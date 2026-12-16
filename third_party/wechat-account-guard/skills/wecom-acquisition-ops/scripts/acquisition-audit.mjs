#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

const OPEN_HI = 0.4;
const OPEN_LO = 0.2;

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
    channel: pick(row, ['渠道']),
    add: toNum(pick(row, ['添加', '添加数']), '添加'),
    pass: toNum(pick(row, ['通过', '通过数']), '通过'),
    open: toNum(pick(row, ['开口', '开口数']), '开口'),
    first: optNum(row, ['首单', '首单数'], 0),
  };
}
function parseRows(raw) {
  if (!Array.isArray(raw)) throw new Error('输入必须是行数组');
  const rows = raw.map(normalizeRow);
  if (!rows.length) throw new Error('清单为空，请提供至少一行数据');
  for (const row of rows) {
    if (!row.channel) throw new Error('存在缺「渠道」的行');
  }
  return rows;
}
function parseAcquisitionAuditJson(text) { return parseRows(JSON.parse(text)); }
function parseCsv(text) { return parseRows(parseCsvText(text)); }
function analyzeRow(row) {
  const pass_rate = rate(row.pass, row.add);
  const open_rate = rate(row.open, row.pass);
  const first_rate = rate(row.first, row.open);
  const level = open_rate === null ? 'unknown' : levelOf(open_rate, OPEN_HI, OPEN_LO);
  return Object.assign({}, row, { pass_rate, open_rate, first_rate, level });
}
function analyze(rows) {
  const rowsOut = rows.map(analyzeRow);
  const totals = rowsOut.reduce((acc, r) => {
    acc.add += r.add; acc.pass += r.pass; acc.open += r.open; acc.first += r.first;
    return acc;
  }, { add: 0, pass: 0, open: 0, first: 0 });
  const summary = {
    rows: rowsOut.length,
    totals,
    pass_rate: pct(rate(totals.pass, totals.add)),
    open_rate: pct(rate(totals.open, totals.pass)),
    first_rate: pct(rate(totals.first, totals.open)),
  };
  summary.grade = levelOf(rate(totals.open, totals.pass), OPEN_HI, OPEN_LO);
  const weak_channels = rowsOut
    .filter((r) => r.level !== 'green')
    .map((r) => ({ channel: r.channel, open_rate: r.open_rate === null ? null : pct(r.open_rate), level: r.level }));
  const actions = rowsOut
    .filter((r) => r.level !== 'green')
    .map((r) => r.level === 'unknown'
      ? '【' + r.channel + '】通过数或开口数为 0，无法计算开口率：先补数据'
      : '【' + r.channel + '】开口率 ' + pct(r.open_rate) + '%（阈值 40/20）：检查欢迎语后的首问设计，T+1 未回复换角度跟进');
  return Object.assign({}, summary, { rows: rowsOut, weak_channels, actions });
}
function toMarkdown(r) {
  const lines = [];
  lines.push('# 获客承接与加粉运营自查报告');
  lines.push('');
  lines.push('- 整体：通过率 ' + r.pass_rate + '%、开口率 ' + r.open_rate + '%、首单率 ' + r.first_rate + '%（分级：' + gradeCn(r.grade) + '）');
  lines.push('');
  lines.push('## 分渠道');
  r.rows.forEach((row) => {
    lines.push('- ' + row.channel + '：添加 ' + row.add + '，通过率 ' + (row.pass_rate === null ? '未知' : pct(row.pass_rate) + '%') + '，开口率 ' + (row.open_rate === null ? '未知' : pct(row.open_rate) + '%') + '（' + gradeCn(row.level) + '）');
  });
  lines.push('');
  lines.push('## 优先动作');
  r.actions.forEach((a) => lines.push('- ' + a));
  lines.push('');
  lines.push('> 开口率阈值 40/20 为启发式自查口径，不是企业微信官方标准。');
  return lines.join('\n');
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) { process.stdout.write('用法: node acquisition-audit.mjs --input <csv> [--json] [--out <md>]\n'); return; }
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


export { parseAcquisitionAuditJson, analyze as analyzeAcquisitionAudit };
