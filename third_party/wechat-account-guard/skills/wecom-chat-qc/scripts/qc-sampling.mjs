#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

const YES_SET = ['是', '已抽检', 'y', 'true', '1'];
const NO_SET = ['否', '未抽检', '未复盘', 'n', 'false', '0', ''];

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

function flag(raw) {
  const v = String(raw == null ? '' : raw).trim().toLowerCase();
  if (YES_SET.indexOf(v) >= 0) return true;
  if (NO_SET.indexOf(v) >= 0) return false;
  return false;
}
function normalizeRow(row) {
  return {
    sid: pick(row, ['会话ID', '会话id', 'ID']) || '(未编号)',
    member: pick(row, ['成员', '客服']) || '(未登记)',
    sampled: flag(pick(row, ['抽检', '是否抽检'])),
    risks: optNum(row, ['风险点数', '风险点'], 0),
    reviewed: flag(pick(row, ['已复盘', '复盘'])),
  };
}
function parseRows(raw) {
  if (!Array.isArray(raw)) throw new Error('输入必须是行数组');
  const rows = raw.map(normalizeRow);
  if (!rows.length) throw new Error('清单为空，请提供至少一行数据');
  return rows;
}
function parseQcSamplingJson(text) { return parseRows(JSON.parse(text)); }
function parseCsv(text) { return parseRows(parseCsvText(text)); }
function analyze(rows) {
  const sampled_rows = rows.filter((r) => r.sampled);
  const reviewed_rows = sampled_rows.filter((r) => r.reviewed);
  const risk_rows = sampled_rows.filter((r) => r.risks > 0 && !r.reviewed);
  const coverage = pct(rows.length ? sampled_rows.length / rows.length : 0);
  const reviewed_ratio = pct(sampled_rows.length ? reviewed_rows.length / sampled_rows.length : 0);
  const member_stats = {};
  rows.forEach((r) => {
    if (!member_stats[r.member]) member_stats[r.member] = { total: 0, sampled: 0 };
    member_stats[r.member].total += 1;
    if (r.sampled) member_stats[r.member].sampled += 1;
  });
  const levels = [
    coverage >= 10 ? 'green' : coverage >= 5 ? 'yellow' : 'red',
    risk_rows.length ? 'red' : reviewed_ratio >= 90 ? 'green' : reviewed_ratio >= 70 ? 'yellow' : 'red',
  ];
  const grade = worst(levels);
  const actions = risk_rows.map((r) => '【' + r.sid + '】风险点 ' + r.risks + ' 未复盘：本周完成复盘并记录整改');
  if (coverage < 10) actions.push('抽检覆盖率 ' + coverage + '%（目标 ≥10%）：提高抽检量并随机覆盖各成员');
  if (reviewed_ratio < 90 && sampled_rows.length) actions.push('复盘率 ' + reviewed_ratio + '%（目标 ≥90%）：给抽检会话排复盘截止日');
  return {
    rows_total: rows.length, sampled_count: sampled_rows.length,
    coverage, reviewed_count: reviewed_rows.length, reviewed_ratio,
    risk_unreviewed: risk_rows.length, risk_rows,
    member_stats, grade, actions,
  };
}
function toMarkdown(r) {
  const lines = [];
  lines.push('# 会话检索与质检抽样自查报告');
  lines.push('');
  lines.push('- 会话 ' + r.rows_total + ' 条：抽检 ' + r.sampled_count + ' 条（覆盖率 ' + r.coverage + '%），已复盘 ' + r.reviewed_count + ' 条（复盘率 ' + r.reviewed_ratio + '%）');
  lines.push('- 风险未复盘 ' + r.risk_unreviewed + ' 条（分级：' + gradeCn(r.grade) + '）');
  lines.push('');
  lines.push('## 优先动作');
  r.actions.forEach((a) => lines.push('- ' + a));
  lines.push('');
  lines.push('> 覆盖率 10/5、复盘率 90/70 为启发式口径；质检结论用于辅导不用于扣罚。');
  return lines.join('\n');
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) { process.stdout.write('用法: node qc-sampling.mjs --input <csv> [--json] [--out <md>]\n'); return; }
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


export { parseQcSamplingJson, analyze as analyzeQcSampling };
