#!/usr/bin/env node
// 会员台账诊断：只做分层、流失预警与召回建议，不自动扣款、不代管储值资金、不自动群发。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['member_code', 'tier', 'points', 'last_purchase_days', 'year_spend_yuan', 'expiring_points'];
export const TIERS = ['vip', 'normal', 'new'];

export const CHURN_DAYS = 90;
export const LARGE_THRESHOLD = 10000;

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,7}$/;
const AMOUNT_RE = /^\d+(\.\d{1,2})?$/;

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.last_purchase_days > CHURN_DAYS) risks.push('流失预警');
  if (entry.expiring_points > 0) risks.push('积分将过期');
  if (entry.year_spend_yuan >= LARGE_THRESHOLD) risks.push('大额会员');
  return risks;
}

export function priorityOf(entry) {
  if (entry.tier === 'vip' && entry.last_purchase_days > CHURN_DAYS) return 'P0';
  if (riskTypesOf(entry).length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.tier === 'vip' && entry.last_purchase_days > CHURN_DAYS) {
    actions.push('当天人工一对一召回：店长/核心销售出面，给权益补偿并登记流失原因');
  } else if (entry.risks.includes('流失预警')) {
    actions.push('7 天内人工召回触达：专属权益 + 一对一关怀，不群发、不自动批量');
  }
  if (entry.risks.includes('积分将过期')) actions.push('过期前 7 天/3 天提醒兑换，说明兑换方式与期限');
  if (entry.risks.includes('大额会员')) actions.push('纳入重点维护：固定跟进人、季度权益盘点');
  if (!entry.risks.length) actions.push('按常规节奏维护，按复购周期轻触达');
  return actions;
}

function parseInt0(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!INT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为非负整数`);
  return Number(text);
}

function parseAmount(value, index) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!AMOUNT_RE.test(text)) throw new Error(`第 ${index} 行 year_spend_yuan 需为最多两位小数的非负金额`);
  return Number(text);
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 member_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 member_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 member_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const member_code = normalizeCode(row.member_code, index);
  const tier = String(row.tier || '').trim().toLowerCase();
  if (!TIERS.includes(tier)) throw new Error(`第 ${index} 行 tier 必须是 ${TIERS.join('/')} 之一`);
  const points = parseInt0(row.points, index, 'points');
  const last_purchase_days = parseInt0(row.last_purchase_days, index, 'last_purchase_days');
  const year_spend_yuan = parseAmount(row.year_spend_yuan, index);
  const expiring_points = parseInt0(row.expiring_points, index, 'expiring_points');
  if (expiring_points > points) throw new Error(`第 ${index} 行 expiring_points 不能大于 points`);
  return { member_code, tier, points, last_purchase_days, year_spend_yuan, expiring_points };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.member_code)) dup.add(row.member_code);
    seen.add(row.member_code);
  }
  if (dup.size) throw new Error(`member_code 重复，一个会员一行：${[...dup].join(', ')}`);
}

export function parseMemberCsv(text) {
  const lines = String(text).replace(/^\uFEFF/, '').split(/\r?\n/).filter((line) => line.trim());
  if (lines.length < 2) throw new Error('CSV 至少需要表头和一行数据');
  const header = lines[0].split(',').map((cell) => cell.trim().toLowerCase());
  const missing = REQUIRED_COLUMNS.filter((col) => !header.includes(col));
  if (missing.length) throw new Error(`缺少必填列：${missing.join(', ')}`);
  const rows = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cells = lines[i].split(',').map((cell) => cell.trim());
    const row = {};
    header.forEach((col, idx) => {
      row[col] = cells[idx] === undefined ? '' : cells[idx];
    });
    rows.push(parseRow(row, i + 1));
  }
  assertUnique(rows);
  return rows;
}

export function parseMemberJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  const rows = data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    return parseRow(item, index + 1);
  });
  assertUnique(rows);
  return rows;
}

export function analyzeMembers(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const risks = riskTypesOf(entry);
    const completed = { ...entry, risks };
    const priority = priorityOf(completed);
    return { ...completed, priority, actions: actionsFor(completed) };
  });
  const count = (fn) => items.filter(fn).length;
  const sum = (key) => items.reduce((acc, item) => acc + item[key], 0);
  const byTier = {};
  for (const tier of TIERS) {
    const group = items.filter((item) => item.tier === tier);
    byTier[tier] = {
      count: group.length,
      churn_count: group.filter((item) => item.risks.includes('流失预警')).length,
      points_total: group.reduce((acc, item) => acc + item.points, 0),
      year_spend_total: group.reduce((acc, item) => acc + item.year_spend_yuan, 0),
    };
  }
  return {
    items,
    summary: {
      total: items.length,
      vip_count: count((i) => i.tier === 'vip'),
      normal_count: count((i) => i.tier === 'normal'),
      new_count: count((i) => i.tier === 'new'),
      churn_count: count((i) => i.risks.includes('流失预警')),
      expiring_count: count((i) => i.risks.includes('积分将过期')),
      large_count: count((i) => i.risks.includes('大额会员')),
      points_total: sum('points'),
      expiring_points_total: sum('expiring_points'),
      year_spend_total: sum('year_spend_yuan'),
      by_tier: byTier,
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      `流失预警 = 超过 ${CHURN_DAYS} 天未复购；积分将过期 = 过期积分 >0；大额会员 = 年消费 ≥${LARGE_THRESHOLD} 元。`,
      'P0：VIP 且流失（当天人工召回）；P1：命中任一风险；P2：健康会员。',
      '分层是服务强度分层，不是身份歧视；召回必须人工触达，不自动群发、不自动扣款。',
    ],
  };
}

const TIER_LABEL = { vip: 'VIP', normal: '普通', new: '新会员' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微会员复购与流失预警报告');
  lines.push('');
  lines.push('> 分层是服务强度分层；召回必须人工触达，不自动群发、不自动扣款、不代管储值资金。');
  lines.push('');
  lines.push('| 会员 | 分层 | 积分 | 未复购(天) | 年消费(元) | 过期积分 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    lines.push(`| ${entry.member_code} | ${TIER_LABEL[entry.tier]} | ${entry.points} | ${entry.last_purchase_days} | ${entry.year_spend_yuan} | ${entry.expiring_points} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  const s = result.summary;
  lines.push('');
  lines.push(`汇总：${s.total} 名会员（VIP ${s.vip_count} / 普通 ${s.normal_count} / 新会员 ${s.new_count}）；流失预警 ${s.churn_count} / 积分将过期 ${s.expiring_count} / 大额 ${s.large_count}；积分合计 ${s.points_total}、过期积分合计 ${s.expiring_points_total}、年消费合计 ${s.year_spend_total} 元；P0 ${s.p0_count} / P1 ${s.p1_count} / P2 ${s.p2_count}。`);
  lines.push('');
  lines.push('分层汇总：');
  for (const tier of TIERS) {
    const g = s.by_tier[tier];
    lines.push(`- ${TIER_LABEL[tier]}：${g.count} 名，流失 ${g.churn_count}，积分合计 ${g.points_total}，年消费合计 ${g.year_spend_total} 元`);
  }
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.member_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不自动扣款、不代管储值资金、不自动群发召回、不批量私信、不虚假承诺权益；涉及预付卡备案或消费者权益争议时应咨询专业人士并遵守适用法规。');
  return `${lines.join('\n')}\n`;
}

function readInput(file) {
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch {
    throw new Error(`无法读取输入文件：${file}`);
  }
  const trimmed = text.trim();
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseMemberJson(trimmed);
  return parseMemberCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/member-tier.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: member_code, tier, points, last_purchase_days, year_spend_yuan, expiring_points',
      'tier: vip / normal / new',
      '风险: 流失预警(>90天未复购)、积分将过期(过期积分>0)、大额会员(年消费≥10000元)',
      '优先级: VIP且流失=P0；命中任一风险=P1；健康=P2',
      '只做台账诊断与召回建议，不自动扣款、不代管储值资金，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供会员台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeMembers(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[member-tier] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
