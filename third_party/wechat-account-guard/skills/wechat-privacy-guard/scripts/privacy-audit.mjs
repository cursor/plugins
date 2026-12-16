#!/usr/bin/env node
// 隐私安全自查：只做自查项分级、风险标记与整改建议，不改设置、不举报、不监控任何账号。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['item_code', 'category', 'setting_state', 'last_review_days', 'incident_count'];
export const CATEGORIES = ['settings', 'authorization', 'chat', 'device', 'report'];
export const STATES = ['on', 'off', 'partial'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,5}$/;

export function reviewGrade(days) {
  if (days <= 90) return 'ok';
  if (days <= 180) return 'due';
  return 'overdue';
}

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.setting_state === 'off') risks.push('设置未落实');
  if (entry.setting_state === 'partial') risks.push('部分落实');
  if (entry.incident_count > 0) risks.push('已发生风险');
  if (entry.review === 'overdue') risks.push('复查超期');
  if (entry.review === 'due') risks.push('复查到期');
  return risks;
}

export function priorityOf(entry) {
  if (entry.setting_state === 'off' && entry.incident_count > 0) return 'P0';
  if (entry.risks.length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.setting_state === 'off') actions.push('当天按设置清单开启该项，开启后截图登记状态');
  if (entry.setting_state === 'partial') actions.push('72 小时内按最小化原则补齐该项配置');
  if (entry.incident_count > 0) actions.push('按处置卡止损留证（不转账、不点链接），走官方入口举报并登记');
  if (entry.review === 'overdue') actions.push('本周完成该项复查并登记结果');
  if (entry.review === 'due') actions.push('本月安排复查，结果记入跟踪表');
  if (!actions.length) actions.push('保持现状，纳入月度巡检');
  return actions;
}

function parseInt0(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!INT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为 0–99999 的整数`);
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
  const setting_state = String(row.setting_state || '').trim().toLowerCase();
  if (!STATES.includes(setting_state)) throw new Error(`第 ${index} 行 setting_state 必须是 ${STATES.join('/')} 之一`);
  const last_review_days = parseInt0(row.last_review_days, index, 'last_review_days');
  const incident_count = parseInt0(row.incident_count, index, 'incident_count');
  return { item_code, category, setting_state, last_review_days, incident_count };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.item_code)) dup.add(row.item_code);
    seen.add(row.item_code);
  }
  if (dup.size) throw new Error(`item_code 重复，一个自查项一行，请合并后再自查：${[...dup].join(', ')}`);
}

export function parsePrivacyCsv(text) {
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

export function parsePrivacyJson(text) {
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

export function analyzePrivacy(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const review = reviewGrade(entry.last_review_days);
    const withGrades = { ...entry, review };
    const risks = riskTypesOf(withGrades);
    const completed = { ...withGrades, risks };
    const priority = priorityOf(completed);
    return { ...completed, priority, actions: actionsFor(completed) };
  });
  const count = (fn) => items.filter(fn).length;
  return {
    items,
    summary: {
      total: items.length,
      on_count: count((i) => i.setting_state === 'on'),
      partial_count: count((i) => i.setting_state === 'partial'),
      off_count: count((i) => i.setting_state === 'off'),
      incident_items: count((i) => i.incident_count > 0),
      review_ok: count((i) => i.review === 'ok'),
      review_due: count((i) => i.review === 'due'),
      review_overdue: count((i) => i.review === 'overdue'),
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      '复查分级：距上次复查 ≤90 天正常、91–180 天到期、>180 天超期。',
      '已发生风险且设置未落实的项为 P0；其余命中风险标签的项为 P1。',
      '结果是按所填状态的确定性计算，不代表平台官方安全状态。',
    ],
  };
}

const STATE_LABEL = { on: '已落实', partial: '部分落实', off: '未落实' };
const REVIEW_LABEL = { ok: '正常', due: '到期', overdue: '超期' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微隐私安全自查报告');
  lines.push('');
  lines.push('> 设置状态与复查分级按所填数据计算；举报与止损只走官方渠道。');
  lines.push('');
  lines.push('| 自查项 | 分类 | 设置状态 | 上次复查 | 复查分级 | 已发生事件 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    lines.push(`| ${entry.item_code} | ${entry.category} | ${STATE_LABEL[entry.setting_state]} | ${entry.last_review_days} 天前 | ${REVIEW_LABEL[entry.review]} | ${entry.incident_count} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  lines.push('');
  lines.push(`汇总：${result.summary.total} 项自查；已落实 ${result.summary.on_count} / 部分落实 ${result.summary.partial_count} / 未落实 ${result.summary.off_count}；已发生风险 ${result.summary.incident_items} 项；复查正常 ${result.summary.review_ok} / 到期 ${result.summary.review_due} / 超期 ${result.summary.review_overdue}；P0 ${result.summary.p0_count} / P1 ${result.summary.p1_count} / P2 ${result.summary.p2_count}。`);
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.item_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不代改设置、不代操作举报、不监控任何账号、不破解隐私设置；涉及诈骗报案或法律纠纷时应咨询专业人士。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parsePrivacyJson(trimmed);
  return parsePrivacyCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/privacy-audit.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: item_code, category, setting_state, last_review_days, incident_count',
      'category: settings / authorization / chat / device / report',
      'setting_state: on 已落实 / partial 部分落实 / off 未落实',
      '分级: 复查 ≤90 正常 / 91–180 到期 / >180 超期；未落实+已发生风险 = P0',
      '只做确定性分级与整改建议，不代改设置、不代举报，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供自查项 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzePrivacy(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[privacy-audit] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
