#!/usr/bin/env node
// 活动台账诊断：只做预算/达标/合规分级与复盘建议，不刷量、不诱导裂变、不自动群发。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['campaign_code', 'budget_yuan', 'target_adds', 'actual_adds', 'cost_yuan', 'compliance_check'];
export const COMPLIANCE_VALUES = ['pass', 'pending', 'fail'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const COUNT_RE = /^\d{1,6}$/;
const AMOUNT_RE = /^\d{1,9}(\.\d{1,2})?$/;

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.cost_yuan > entry.budget_yuan) risks.push('预算超支');
  if (entry.actual_adds < entry.target_adds * 0.8) risks.push('加人未达标');
  if (entry.compliance_check === 'fail') risks.push('合规未过');
  return risks;
}

export function priorityOf(entry) {
  if (entry.compliance_check === 'fail') return 'P0';
  if (riskTypesOf(entry).length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.compliance_check === 'fail') actions.push('P0 停下整改：按合规检查清单逐项过，整改完成后重新审查再继续');
  if (entry.risks.includes('预算超支')) actions.push('当天冻结追加投入，核对超支项（奖品/物料/推广），复盘后调整预算口径');
  if (entry.risks.includes('加人未达标')) actions.push('先查承接（欢迎语、首响）再查投放量；追加预算前必须先修承接');
  if (entry.compliance_check === 'pending') actions.push('排期完成合规检查，未过审不加大投放');
  if (entry.priority === 'P2') actions.push('保持节奏，按复盘口径记录数据');
  return actions;
}

function parseCount(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!COUNT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为非负整数`);
  return Number(text);
}

function parseAmount(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!AMOUNT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为金额数字（最多两位小数，不带单位）`);
  return Math.round(Number(text) * 100) / 100;
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 campaign_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 campaign_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 campaign_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const campaign_code = normalizeCode(row.campaign_code, index);
  const budget_yuan = parseAmount(row.budget_yuan, index, 'budget_yuan');
  const target_adds = parseCount(row.target_adds, index, 'target_adds');
  const actual_adds = parseCount(row.actual_adds, index, 'actual_adds');
  const cost_yuan = parseAmount(row.cost_yuan, index, 'cost_yuan');
  const compliance_check = String(row.compliance_check || '').trim().toLowerCase();
  if (!COMPLIANCE_VALUES.includes(compliance_check)) throw new Error(`第 ${index} 行 compliance_check 必须是 ${COMPLIANCE_VALUES.join('/')} 之一`);
  return { campaign_code, budget_yuan, target_adds, actual_adds, cost_yuan, compliance_check };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.campaign_code)) dup.add(row.campaign_code);
    seen.add(row.campaign_code);
  }
  if (dup.size) throw new Error(`campaign_code 重复，一个活动一行：${[...dup].join(', ')}`);
}

export function parseCampaignCsv(text) {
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

export function parseCampaignJson(text) {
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

export function analyzeCampaigns(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const risks = riskTypesOf(entry);
    const priority = priorityOf(entry);
    const achievement = entry.target_adds > 0 ? Math.round((entry.actual_adds / entry.target_adds) * 1000) / 10 : null;
    return { ...entry, risks, priority, achievement_rate: achievement, actions: actionsFor({ ...entry, risks, priority }) };
  });
  const count = (fn) => items.filter(fn).length;
  const sum = (key) => Math.round(items.reduce((acc, item) => acc + item[key], 0) * 100) / 100;
  const targetTotal = sum('target_adds');
  const actualTotal = sum('actual_adds');
  const costTotal = sum('cost_yuan');
  return {
    items,
    summary: {
      total: items.length,
      budget_total: sum('budget_yuan'),
      cost_total: costTotal,
      target_adds_total: targetTotal,
      actual_adds_total: actualTotal,
      overall_achievement_rate: targetTotal > 0 ? Math.round((actualTotal / targetTotal) * 1000) / 10 : null,
      cost_per_add: actualTotal > 0 ? Math.round((costTotal / actualTotal) * 100) / 100 : null,
      overspend_count: count((i) => i.risks.includes('预算超支')),
      underachieve_count: count((i) => i.risks.includes('加人未达标')),
      compliance_fail_count: count((i) => i.compliance_check === 'fail'),
      compliance_pending_count: count((i) => i.compliance_check === 'pending'),
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      '风险：预算超支（花费>预算）、加人未达标（实际<目标×80%）、合规未过（fail）。',
      'P0：合规未过，一票否决先整改；命中任一风险为 P1；健康活动为 P2。',
      '防刷用规则与限额（限领/去重/人工抽奖/公示），不刷量、不诱导裂变、不自动群发。',
    ],
  };
}

const COMPLIANCE_LABEL = { pass: '合规通过', pending: '待审查', fail: '合规未过' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微活动台账诊断报告');
  lines.push('');
  lines.push('> 合规一票否决；防刷靠规则与限额，不刷量、不诱导裂变、不自动群发。');
  lines.push('');
  lines.push('| 活动 | 预算(元) | 花费(元) | 目标加人 | 实际加人 | 达标率 | 合规 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    const rate = entry.achievement_rate === null ? '—' : `${entry.achievement_rate}%`;
    lines.push(`| ${entry.campaign_code} | ${entry.budget_yuan.toFixed(2)} | ${entry.cost_yuan.toFixed(2)} | ${entry.target_adds} | ${entry.actual_adds} | ${rate} | ${COMPLIANCE_LABEL[entry.compliance_check]} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  const s = result.summary;
  const overall = s.overall_achievement_rate === null ? '—' : `${s.overall_achievement_rate}%`;
  const cpa = s.cost_per_add === null ? '—' : `${s.cost_per_add.toFixed(2)} 元`;
  lines.push('');
  lines.push(`汇总：${s.total} 个活动；预算合计 ${s.budget_total.toFixed(2)} 元、花费合计 ${s.cost_total.toFixed(2)} 元；目标加人 ${s.target_adds_total}、实际 ${s.actual_adds_total}（整体达标率 ${overall}）；单人加微成本 ${cpa}；超支 ${s.overspend_count} / 未达标 ${s.underachieve_count} / 合规未过 ${s.compliance_fail_count} / 待审查 ${s.compliance_pending_count}；P0 ${s.p0_count} / P1 ${s.p1_count} / P2 ${s.p2_count}。`);
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.campaign_code}（${entry.priority} / ${entry.risks.join('、') || '待审查'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不诱导分享、不强制邀请、不刷量、不虚假宣传、不自动群发活动通知；涉及有奖销售或广告合规时应咨询专业人士并遵守广告法与反不正当竞争法。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseCampaignJson(trimmed);
  return parseCampaignCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/campaign-planner.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: campaign_code, budget_yuan, target_adds, actual_adds, cost_yuan, compliance_check',
      'compliance_check: pass 通过 / pending 待审 / fail 未过（fail = P0 一票否决）',
      '风险: 预算超支(花费>预算)、加人未达标(实际<目标×80%)；防刷靠规则与限额，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供活动台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeCampaigns(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[campaign-planner] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
