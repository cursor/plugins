#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

const ACTIVE_HI = 30; const ACTIVE_LO = 15;
const SLEEP_RED = 40; const SLEEP_YELLOW = 20;
const CHURN_RED = 20; const CHURN_YELLOW = 10;

function gradeCn(g) { return g === 'green' ? '绿' : g === 'yellow' ? '黄' : g === 'unknown' ? '未知' : '红'; }
function parseCsvText(text) {
  const lines = String(text == null ? '' : text).replace(/^\uFEFF/, '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return [];
  const header = lines[0].split(',').map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cells = line.split(',').map((c) => c.trim());
    const row = {};
    header.forEach((h, i) => { row[h] = cells[i] === undefined ? '' : cells[i]; });
    return row;
  });
}
function pick(row, names) {
  for (const name of names) {
    if (row[name] !== undefined && String(row[name]).trim() !== '') return String(row[name]).trim();
  }
  return '';
}
function toNum(v, field) {
  const n = Number(String(v == null ? '' : v).trim());
  if (!Number.isFinite(n)) throw new Error('字段「' + field + '」不是数字：' + v);
  return n;
}
function optNum(row, names, fallback) {
  const raw = pick(row, names);
  if (raw === '') return fallback;
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
}
function pct(x) { return Math.round(x * 1000) / 10; }
function rate(num, den) { return den > 0 ? num / den : null; }
function levelOf(x, hi, lo) { if (x === null) return 'unknown'; return x >= hi ? 'green' : x >= lo ? 'yellow' : 'red'; }
function worst(levels) {
  if (levels.indexOf('red') >= 0) return 'red';
  if (levels.indexOf('yellow') >= 0) return 'yellow';
  if (levels.indexOf('unknown') >= 0) return 'unknown';
  return 'green';
}

function normalizeRow(row) {
  return {
    period: pick(row, ['周期', '月份']),
    c_new: toNum(pick(row, ['新客', '新增']), '新客'),
    c_active: toNum(pick(row, ['活跃客', '活跃']), '活跃客'),
    c_deal: toNum(pick(row, ['成交客', '成交']), '成交客'),
    c_sleep: toNum(pick(row, ['沉睡客', '沉睡']), '沉睡客'),
    c_churn: toNum(pick(row, ['流失客', '流失']), '流失客'),
  };
}
function parseRows(raw) {
  if (!Array.isArray(raw)) throw new Error('输入必须是行数组');
  const rows = raw.map(normalizeRow);
  if (!rows.length) throw new Error('清单为空，请提供至少一行数据');
  for (const row of rows) {
    if (!row.period) throw new Error('存在缺「周期」的行');
    if (row.c_new + row.c_active + row.c_deal + row.c_sleep + row.c_churn <= 0) throw new Error('周期「' + row.period + '」客户数合计为 0');
  }
  return rows;
}
function parseLifecycleAuditJson(text) { return parseRows(JSON.parse(text)); }
function parseCsv(text) { return parseRows(parseCsvText(text)); }
function analyzeRow(row) {
  const total = row.c_new + row.c_active + row.c_deal + row.c_sleep + row.c_churn;
  const active_share = pct(row.c_active / total);
  const sleep_share = pct(row.c_sleep / total);
  const churn_share = pct(row.c_churn / total);
  const active_level = active_share >= ACTIVE_HI ? 'green' : active_share >= ACTIVE_LO ? 'yellow' : 'red';
  const sleep_level = sleep_share >= SLEEP_RED ? 'red' : sleep_share >= SLEEP_YELLOW ? 'yellow' : 'green';
  const churn_level = churn_share >= CHURN_RED ? 'red' : churn_share >= CHURN_YELLOW ? 'yellow' : 'green';
  return Object.assign({}, row, { total, active_share, sleep_share, churn_share, active_level, sleep_level, churn_level, level: worst([active_level, sleep_level, churn_level]) });
}
function analyze(rows) {
  const rowsOut = rows.map(analyzeRow);
  const grade = worst(rowsOut.map((r) => r.level));
  const actions = [];
  rowsOut.forEach((r) => {
    if (r.sleep_level !== 'green') actions.push('【' + r.period + '】沉睡占比 ' + r.sleep_share + '%（阈值 40/20）：按分层唤醒，避免一刀切群发');
    if (r.churn_level !== 'green') actions.push('【' + r.period + '】流失占比 ' + r.churn_share + '%（阈值 20/10）：先看流失原因分布再排挽回动作');
    if (r.active_level !== 'green') actions.push('【' + r.period + '】活跃占比 ' + r.active_share + '%（阈值 30/15）：优先补首触与首单承接');
  });
  return { rows: rowsOut, rows_total: rowsOut.length, grade, actions };
}
function toMarkdown(r) {
  const lines = [];
  lines.push('# 客户分层与生命周期洞察自查报告');
  lines.push('');
  lines.push('- 周期 ' + r.rows_total + ' 个（分级：' + gradeCn(r.grade) + '）');
  r.rows.forEach((row) => lines.push('- ' + row.period + '：活跃 ' + row.active_share + '%、沉睡 ' + row.sleep_share + '%、流失 ' + row.churn_share + '%（' + gradeCn(row.level) + '）'));
  lines.push('');
  lines.push('## 优先动作');
  r.actions.forEach((a) => lines.push('- ' + a));
  lines.push('');
  lines.push('> 阈值（活跃 30/15、沉睡 40/20、流失 20/10）为启发式口径；分层定义由数据负责人确认。');
  return lines.join('\n');
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) { process.stdout.write('用法: node lifecycle-audit.mjs --input <csv> [--json] [--out <md>]\n'); return; }
  if (!flags.input) fail('缺少 --input 参数（CSV 文件路径）');
  let rows;
  try { rows = parseCsv(fs.readFileSync(flags.input, 'utf8')); } catch (error) { fail('读取或解析输入失败：' + error.message); }
  const result = analyze(rows);
  if (flags.json) { printJson(Object.assign({ ok: true, input: flags.input }, result)); return; }
  const md = toMarkdown(result);
  if (flags.out) { fs.writeFileSync(flags.out, md, 'utf8'); printJson({ ok: true, out: flags.out, grade: result.grade }); return; }
  process.stdout.write(md + '\n');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();


export { parseLifecycleAuditJson, analyze as analyzeLifecycleAudit };
