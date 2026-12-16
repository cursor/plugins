#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

const STAGE_ALIAS = { '报价单': '报价', '报价': '报价', '合同': '合同', '合同审批': '合同', '回款': '回款', '回款中': '回款', '收款': '回款' };
const YES_SET = ['是', '逾期', 'y', 'true', '1'];
const NO_SET = ['否', '', 'n', 'false', '0'];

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
  const rawOverdue = pick(row, ['回款逾期', '逾期', '是否逾期']);
  const stageRaw = pick(row, ['阶段', '商机阶段']);
  return {
    customer: pick(row, ['客户', '客户名称']) || '(未命名)',
    stage: STAGE_ALIAS[stageRaw] || stageRaw,
    amount: optNum(row, ['金额'], 0),
    days: toNum(pick(row, ['更新天数', '更新']), '更新天数'),
    overdue: YES_SET.indexOf(rawOverdue.toLowerCase()) >= 0 && rawOverdue !== '',
  };
}
function parseRows(raw) {
  if (!Array.isArray(raw)) throw new Error('输入必须是行数组');
  const rows = raw.map(normalizeRow);
  if (!rows.length) throw new Error('清单为空，请提供至少一行数据');
  return rows;
}
function parseBillingAuditJson(text) { return parseRows(JSON.parse(text)); }
function parseCsv(text) { return parseRows(parseCsvText(text)); }
function analyze(rows) {
  const rowsOut = rows.map((row) => {
    const level = row.days > 30 ? 'red' : row.days > 10 ? 'yellow' : 'green';
    return Object.assign({}, row, { level, risk_level: row.overdue ? 'red' : level });
  });
  const overdue_rows = rowsOut.filter((r) => r.overdue);
  const overdue_ratio = pct(rowsOut.length ? overdue_rows.length / rowsOut.length : 0);
  const overdue_amount = overdue_rows.reduce((acc, r) => acc + r.amount, 0);
  const stalled = {
    red: rowsOut.filter((r) => !r.overdue && r.days > 30).length,
    yellow: rowsOut.filter((r) => !r.overdue && r.days > 10 && r.days <= 30).length,
    green: rowsOut.filter((r) => !r.overdue && r.days <= 10).length,
  };
  const stalled_ratio = pct(rowsOut.length ? stalled.red / rowsOut.length : 0);
  const max_days = rowsOut.reduce((acc, r) => Math.max(acc, r.days), 0);
  let grade;
  if (overdue_rows.length > 0) grade = overdue_ratio > 10 ? 'red' : 'yellow';
  else if (stalled_ratio > 30) grade = 'red';
  else if (stalled_ratio > 10) grade = 'yellow';
  else grade = 'green';
  const actions = [];
  overdue_rows.forEach((r) => actions.push('【' + r.customer + '】回款逾期（金额 ' + r.amount + '）：今日确认到账计划并升级到负责人'));
  rowsOut.filter((r) => !r.overdue && r.days > 30).forEach((r) => actions.push('【' + r.customer + '】「' + r.stage + '」阶段 ' + r.days + ' 天未更新：本周内跟进并写明下一步动作'));
  rowsOut.filter((r) => !r.overdue && r.days > 10 && r.days <= 30).forEach((r) => actions.push('【' + r.customer + '】「' + r.stage + '」阶段 ' + r.days + ' 天未更新：排入本周跟进名单'));
  return {
    rows: rowsOut, rows_total: rowsOut.length,
    overdue_count: overdue_rows.length, overdue_ratio, overdue_amount,
    stalled, stalled_ratio, max_days, grade, actions,
  };
}
function toMarkdown(r) {
  const lines = [];
  lines.push('# 报价合同与回款跟进自查报告');
  lines.push('');
  lines.push('- 商机 ' + r.rows_total + ' 条：逾期 ' + r.overdue_count + ' 条（' + r.overdue_ratio + '%，金额 ' + r.overdue_amount + '）；停滞红档 ' + r.stalled.red + ' 条（' + r.stalled_ratio + '%）');
  lines.push('- 分级：' + gradeCn(r.grade) + '；最长未更新 ' + r.max_days + ' 天');
  lines.push('');
  lines.push('## 优先动作');
  r.actions.forEach((a) => lines.push('- ' + a));
  lines.push('');
  lines.push('> 停滞阈值 >30 天红、10–30 天黄；只整理企业自有台账，不代承诺回款结果。');
  return lines.join('\n');
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) { process.stdout.write('用法: node billing-audit.mjs --input <csv> [--json] [--out <md>]\n'); return; }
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


export { parseBillingAuditJson, analyze as analyzeBillingAudit };
