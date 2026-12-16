#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

const STAGES = [
  { key: 'add_rate', label: '加微率', num: 'jw', den: 'bg', hi: 0.08, lo: 0.03, hint: '检查入口物料与验证语，确认加微路径是否顺畅' },
  { key: 'open_rate', label: '开口率', num: 'kk', den: 'jw', hi: 0.4, lo: 0.2, hint: '检查欢迎语后的首问设计，降低已读不回' },
  { key: 'first_rate', label: '首单率', num: 'sd', den: 'kk', hi: 0.2, lo: 0.1, hint: '检查开口后的承接与报价动作，缩短首单路径' },
];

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
    bg: toNum(pick(row, ['曝光', '曝光数']), '曝光'),
    jw: toNum(pick(row, ['加微', '加微数']), '加微'),
    kk: toNum(pick(row, ['开口', '开口数']), '开口'),
    sd: toNum(pick(row, ['首单', '首单数']), '首单'),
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
function parseChannelAttributionJson(text) { return parseRows(JSON.parse(text)); }
function parseCsv(text) { return parseRows(parseCsvText(text)); }
function analyzeRow(row) {
  const rates = {};
  const levels = {};
  for (const stage of STAGES) {
    const value = rate(row[stage.num], row[stage.den]);
    rates[stage.key] = value;
    levels[stage.key] = levelOf(value, stage.hi, stage.lo);
  }
  let weakest = null;
  for (const stage of STAGES) {
    if (rates[stage.key] === null) continue;
    if (!weakest || rates[stage.key] < rates[weakest.key]) weakest = stage;
  }
  return Object.assign({}, row, { rates, levels, weakest: weakest ? weakest.key : null });
}
function analyze(rows) {
  const rowsOut = rows.map(analyzeRow);
  const avg = {};
  for (const stage of STAGES) {
    const values = rowsOut.map((r) => r.rates[stage.key]).filter((v) => v !== null);
    avg[stage.key] = values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
  }
  let bottleneck = null;
  for (const stage of STAGES) {
    if (avg[stage.key] === null) continue;
    if (!bottleneck || avg[stage.key] < avg[bottleneck.key]) bottleneck = stage;
  }
  const grade = worst(rowsOut.map((r) => worst(STAGES.map((s) => r.levels[s.key]))));
  const actions = rowsOut.map((r) => {
    if (!r.weakest) return '【' + r.channel + '】分段数据不足，无法定位最弱环节：先补齐曝光与加微数据';
    const stage = STAGES.find((s) => s.key === r.weakest);
    return '【' + r.channel + '】最弱环节「' + stage.label + '」' + pct(r.rates[stage.key]) + '%：' + stage.hint;
  });
  return {
    rows: rowsOut,
    bottleneck: bottleneck ? { stage: bottleneck.key, label: bottleneck.label, avg: pct(avg[bottleneck.key]) } : null,
    grade, actions,
  };
}
function toMarkdown(r) {
  const lines = [];
  lines.push('# 渠道归因与链路分析自查报告');
  lines.push('');
  if (r.bottleneck) lines.push('- 整体最弱环节：「' + r.bottleneck.label + '」平均 ' + r.bottleneck.avg + '%（分级：' + gradeCn(r.grade) + '）');
  lines.push('');
  lines.push('## 分渠道四段转化率');
  r.rows.forEach((row) => {
    lines.push('- ' + row.channel + '：加微率 ' + fmt(row.rates.add_rate) + '、开口率 ' + fmt(row.rates.open_rate) + '、首单率 ' + fmt(row.rates.first_rate));
  });
  lines.push('');
  lines.push('## 优先动作');
  r.actions.forEach((a) => lines.push('- ' + a));
  lines.push('');
  lines.push('> 阈值（加微 8/3、开口 40/20、首单 20/10）为启发式自查口径，不是企业微信官方标准。');
  return lines.join('\n');
}
function fmt(x) { return x === null ? '未知' : pct(x) + '%'; }

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) { process.stdout.write('用法: node channel-attribution.mjs --input <csv> [--json] [--out <md>]\n'); return; }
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


export { parseChannelAttributionJson, analyze as analyzeChannelAttribution };
