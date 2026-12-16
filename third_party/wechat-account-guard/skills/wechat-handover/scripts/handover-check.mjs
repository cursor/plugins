#!/usr/bin/env node
// 交接完成度盘点：只做状态分级、风险标记与移交建议，不代操作账号、不导出客户隐私。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['item_code', 'category', 'status', 'remaining_days'];
export const CATEGORIES = ['account', 'customer', 'device', 'document', 'other'];
export const STATUSES = ['done', 'pending', 'blocked'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,5}$/;

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.status === 'pending') risks.push('待办未完成');
  if (entry.status === 'blocked') risks.push('交接阻塞');
  if (entry.status === 'pending' && entry.remaining_days <= 3) risks.push('交接急迫');
  return risks;
}

export function priorityOf(entry) {
  if (entry.status === 'blocked') return 'P0';
  if (entry.status === 'pending' && entry.remaining_days <= 3) return 'P0';
  if (entry.status === 'pending') return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.status === 'blocked') actions.push('当天上报店长/财务协调解锁，登记阻塞原因，不绕过平台规则');
  if (entry.status === 'pending' && entry.remaining_days <= 3) actions.push('当天完成该项并由移交人、接手人双人确认');
  if (entry.status === 'pending') actions.push('72 小时内完成该项，完成后双人确认并登记时间');
  if (entry.status === 'done') actions.push('复核交接凭证与确认签字，归档台账');
  return actions;
}

function parseInt0(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!INT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为 0–99999 的整数天数`);
  return Number(text);
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 item_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 item_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 item_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const item_code = normalizeCode(row.item_code, index);
  const category = String(row.category || '').trim().toLowerCase();
  if (!CATEGORIES.includes(category)) throw new Error(`第 ${index} 行 category 必须是 ${CATEGORIES.join('/')} 之一`);
  const status = String(row.status || '').trim().toLowerCase();
  if (!STATUSES.includes(status)) throw new Error(`第 ${index} 行 status 必须是 ${STATUSES.join('/')} 之一`);
  const remaining_days = parseInt0(row.remaining_days, index, 'remaining_days');
  return { item_code, category, status, remaining_days };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.item_code)) dup.add(row.item_code);
    seen.add(row.item_code);
  }
  if (dup.size) throw new Error(`item_code 重复，一个交接项一行：${[...dup].join(', ')}`);
}

export function parseHandoverCsv(text) {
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

export function parseHandoverJson(text) {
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

export function analyzeHandover(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const risks = riskTypesOf(entry);
    const completed = { ...entry, risks };
    const priority = priorityOf(completed);
    return { ...completed, priority, actions: actionsFor(completed) };
  });
  const count = (fn) => items.filter(fn).length;
  const doneCount = count((i) => i.status === 'done');
  return {
    items,
    summary: {
      total: items.length,
      done_count: doneCount,
      pending_count: count((i) => i.status === 'pending'),
      blocked_count: count((i) => i.status === 'blocked'),
      urgent_count: count((i) => i.risks.includes('交接急迫')),
      completion_rate: Math.round((doneCount / items.length) * 1000) / 10,
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      '状态：done 已完成 / pending 待办 / blocked 阻塞；交接急迫 = 待办且剩余 ≤3 天。',
      'P0：阻塞或急迫；P1：普通待办；P2：已完成待复核。',
      '交接对象是公司资产与职责，账号实名身份不可转让；不买卖账号、不共享密码。',
    ],
  };
}

const STATUS_LABEL = { done: '已完成', pending: '待办', blocked: '阻塞' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微离职交接盘点报告');
  lines.push('');
  lines.push('> 交接的是公司资产与职责；账号实名身份不可转让，不买卖账号、不共享密码。');
  lines.push('');
  lines.push('| 交接项 | 分类 | 状态 | 剩余天数 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    lines.push(`| ${entry.item_code} | ${entry.category} | ${STATUS_LABEL[entry.status]} | ${entry.remaining_days} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  lines.push('');
  lines.push(`汇总：${result.summary.total} 项交接；已完成 ${result.summary.done_count} / 待办 ${result.summary.pending_count} / 阻塞 ${result.summary.blocked_count}；急迫 ${result.summary.urgent_count} 项；完成率 ${result.summary.completion_rate}%；P0 ${result.summary.p0_count} / P1 ${result.summary.p1_count} / P2 ${result.summary.p2_count}。`);
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.item_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不买卖账号、不共享密码、不绕过平台实名与安全机制、不批量导出客户隐私；涉及劳动争议或客户资源归属纠纷时应咨询专业人士。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseHandoverJson(trimmed);
  return parseHandoverCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/handover-check.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: item_code, category, status, remaining_days',
      'category: account / customer / device / document / other',
      'status: done 已完成 / pending 待办 / blocked 阻塞',
      '风险: 待办未完成、交接阻塞、交接急迫(待办且剩余≤3天)；阻塞或急迫 = P0',
      '只做确定性分级与移交建议，不代操作账号、不导出客户隐私，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供交接清单 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeHandover(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[handover-check] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
