#!/usr/bin/env node
// 渠道归因：只做四率一成本计算与链路诊断，不自动加人、不刷量、不抓取平台数据。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['channel_code', 'visits', 'adds', 'first_replies', 'deals', 'spend_yuan'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const COUNT_RE = /^\d{1,7}$/;
const AMOUNT_RE = /^\d{1,9}(\.\d{1,2})?$/;

const round1 = (n) => Math.round(n * 10) / 10;
const round2 = (n) => Math.round(n * 100) / 100;

export function metricsOf(entry) {
  const add_rate = entry.visits > 0 ? round1((entry.adds / entry.visits) * 100) : null;
  const reply_rate = entry.adds > 0 ? round1((entry.first_replies / entry.adds) * 100) : null;
  const deal_rate = entry.adds > 0 ? round1((entry.deals / entry.adds) * 100) : null;
  const cost_per_add = entry.adds > 0 ? round2(entry.spend_yuan / entry.adds) : null;
  return { add_rate, reply_rate, deal_rate, cost_per_add };
}

export function riskTypesOf(entry) {
  const risks = [];
  const m = metricsOf(entry);
  if (m.add_rate !== null && m.add_rate < 10) risks.push('加微率低');
  if (m.reply_rate !== null && m.reply_rate < 80) risks.push('首响率低');
  if (m.deal_rate !== null && m.deal_rate < 20) risks.push('成交率低');
  if ((entry.adds > 0 && m.cost_per_add > 100) || (entry.adds === 0 && entry.spend_yuan > 0)) risks.push('高成本');
  return risks;
}

export function priorityOf(entry) {
  if (entry.adds === 0 && entry.visits >= 100) return 'P0';
  if (riskTypesOf(entry).length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.priority === 'P0') actions.push('当天检查入口与验证语：利益点是否清楚、活码是否正常，48 小时内复测加微数');
  if (entry.risks.includes('加微率低')) actions.push('优化入口利益点与加微理由，一渠道一码并带来源参数');
  if (entry.risks.includes('首响率低')) actions.push('固定欢迎语与值班表，目标 5 分钟内首响，一周后复测');
  if (entry.risks.includes('成交率低')) actions.push('补 7 天承接 SOP 与跟进节奏，先跑通小额成交再放量');
  if (entry.risks.includes('高成本')) actions.push('暂停放量，先修入口转化再回预算；四周仍双差则砍掉该渠道');
  if (entry.priority === 'P2') actions.push('保持现状，每周复跑归因表观察四率趋势');
  return actions;
}

function parseCount(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!COUNT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为非负整数`);
  return Number(text);
}

function parseAmount(value, index) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!AMOUNT_RE.test(text)) throw new Error(`第 ${index} 行 spend_yuan 需为金额数字（最多两位小数，不带单位）`);
  return round2(Number(text));
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 channel_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 channel_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 channel_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const channel_code = normalizeCode(row.channel_code, index);
  const visits = parseCount(row.visits, index, 'visits');
  const adds = parseCount(row.adds, index, 'adds');
  const first_replies = parseCount(row.first_replies, index, 'first_replies');
  const deals = parseCount(row.deals, index, 'deals');
  const spend_yuan = parseAmount(row.spend_yuan, index);
  if (adds > visits) throw new Error(`第 ${index} 行 adds 不能大于 visits`);
  if (first_replies > adds) throw new Error(`第 ${index} 行 first_replies 不能大于 adds`);
  if (deals > adds) throw new Error(`第 ${index} 行 deals 不能大于 adds`);
  return { channel_code, visits, adds, first_replies, deals, spend_yuan };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.channel_code)) dup.add(row.channel_code);
    seen.add(row.channel_code);
  }
  if (dup.size) throw new Error(`channel_code 重复，一个渠道一行：${[...dup].join(', ')}`);
}

export function parseChannelCsv(text) {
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

export function parseChannelJson(text) {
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

export function analyzeChannels(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const risks = riskTypesOf(entry);
    const priority = priorityOf(entry);
    return { ...entry, ...metricsOf(entry), risks, priority, actions: actionsFor({ ...entry, risks, priority }) };
  });
  const count = (fn) => items.filter(fn).length;
  const sum = (key) => items.reduce((acc, item) => acc + item[key], 0);
  const totalVisits = sum('visits');
  const totalAdds = sum('adds');
  const totalDeals = sum('deals');
  return {
    items,
    summary: {
      channel_count: items.length,
      total_visits: totalVisits,
      total_adds: totalAdds,
      total_first_replies: sum('first_replies'),
      total_deals: totalDeals,
      total_spend: round2(sum('spend_yuan')),
      overall_add_rate: totalVisits > 0 ? round1((totalAdds / totalVisits) * 100) : null,
      overall_deal_rate: totalAdds > 0 ? round1((totalDeals / totalAdds) * 100) : null,
      overall_cost_per_add: totalAdds > 0 ? round2(sum('spend_yuan') / totalAdds) : null,
      low_add_rate_count: count((i) => i.risks.includes('加微率低')),
      low_reply_count: count((i) => i.risks.includes('首响率低')),
      low_deal_count: count((i) => i.risks.includes('成交率低')),
      high_cost_count: count((i) => i.risks.includes('高成本')),
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      '四率一成本：加微率=加微/访问，首响率=24h首响/加微，成交率=成交/加微，单人加微成本=投入/加微。',
      '阈值：加微率 <10%、首响率 <80%、成交率 <20%、单人加微成本 >100 元为风险，阈值可按业务调整。',
      'P0：访问量 ≥100 且加微为 0；命中任一风险为 P1；健康渠道为 P2。',
      '只做台账计算与链路诊断，不自动加人、不刷量、不抓取平台数据。',
    ],
  };
}

const RATE = (v) => (v === null ? '—' : `${v}%`);
const COST = (v) => (v === null ? '—' : `${v.toFixed(2)} 元`);

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微渠道归因与效果诊断报告');
  lines.push('');
  lines.push('> 链路五环：公域曝光 → 私域入口 → 加微动作 → 首响承接 → 成交闭环；只做台账诊断，不自动加人、不刷量。');
  lines.push('');
  lines.push('| 渠道 | 访问 | 加微 | 首响 | 成交 | 加微率 | 首响率 | 成交率 | 单人成本 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    lines.push(`| ${entry.channel_code} | ${entry.visits} | ${entry.adds} | ${entry.first_replies} | ${entry.deals} | ${RATE(entry.add_rate)} | ${RATE(entry.reply_rate)} | ${RATE(entry.deal_rate)} | ${COST(entry.cost_per_add)} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  const s = result.summary;
  lines.push('');
  lines.push(`汇总：${s.channel_count} 个渠道；访问 ${s.total_visits} / 加微 ${s.total_adds} / 成交 ${s.total_deals}；整体加微率 ${RATE(s.overall_add_rate)}、成交率 ${RATE(s.overall_deal_rate)}、单人加微成本 ${COST(s.overall_cost_per_add)}；加微率低 ${s.low_add_rate_count} / 首响率低 ${s.low_reply_count} / 成交率低 ${s.low_deal_count} / 高成本 ${s.high_cost_count}；P0 ${s.p0_count} / P1 ${s.p1_count} / P2 ${s.p2_count}。`);
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.channel_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不自动加人、不刷量买粉、不抓取平台数据、不绕过平台风控、不承诺加微率或成交率；涉及广告投放纠纷时应咨询专业人士并遵守广告法规。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseChannelJson(trimmed);
  return parseChannelCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/channel-attribution.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: channel_code, visits, adds, first_replies, deals, spend_yuan',
      '四率一成本: 加微率<10%、首响率<80%、成交率<20%、单人加微成本>100元 为风险',
      'P0: 访问量≥100 且加微为 0；只做台账诊断，不自动加人、不刷量、不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供渠道台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeChannels(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[channel-attribution] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
