#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

// 违禁词基线：命中即改写；否定语境（前一字为不/无/未/禁止/避免/勿/别）不计入。
const RISK_WORDS = [
  '最佳', '第一', '绝对', '保证', '百分百', // 命中即改写，不做承诺类表述
  '根治', '治愈', '国家级', '全网最低', '免费送', '稳赚', '无效退款', '包治', '速成',
];
const NEGATION_RE = /[不无未禁止避免勿别]/;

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
    id: pick(row, ['素材ID', '素材id', 'ID', 'id']) || '(未编号)',
    channel: pick(row, ['渠道']),
    text: pick(row, ['文案', '文案内容', '素材文案']),
  };
}
function parseRows(raw) {
  if (!Array.isArray(raw)) throw new Error('输入必须是行数组');
  const rows = raw.map(normalizeRow);
  if (!rows.length) throw new Error('清单为空，请提供至少一行数据');
  return rows;
}
function parseAdComplianceScanJson(text) { return parseRows(JSON.parse(text)); }
function parseCsv(text) { return parseRows(parseCsvText(text)); }
function scanText(text) {
  const hits = [];
  for (const word of RISK_WORDS) {
    let idx = text.indexOf(word);
    while (idx >= 0) {
      const prev = idx > 0 ? text.charAt(idx - 1) : '';
      if (!NEGATION_RE.test(prev)) hits.push(word);
      idx = text.indexOf(word, idx + word.length);
    }
  }
  return hits;
}
function analyze(rows) {
  const rowsOut = rows.map((row) => {
    const hits = row.text ? scanText(row.text) : [];
    const level = hits.length >= 3 ? 'red' : hits.length >= 1 ? 'yellow' : 'green';
    return Object.assign({}, row, { hits, hit_count: hits.length, level });
  });
  const hit_rows = rowsOut.filter((r) => r.hits.length > 0);
  const hit_total = rowsOut.reduce((acc, r) => acc + r.hits.length, 0);
  const wordCount = {};
  rowsOut.forEach((r) => r.hits.forEach((w) => { wordCount[w] = (wordCount[w] || 0) + 1; }));
  const top_words = Object.keys(wordCount).sort((a, b) => wordCount[b] - wordCount[a]).map((w) => ({ word: w, count: wordCount[w] }));
  const grade = worst(rowsOut.map((r) => r.level));
  const actions = hit_rows.map((r) => '【' + r.id + '】命中「' + r.hits.join('、') + '」：改为客观可验证的描述或删除');
  return {
    rows: rowsOut, rows_total: rowsOut.length, hit_rows: hit_rows.length,
    hit_total, hit_rate: pct(rowsOut.length ? hit_rows.length / rowsOut.length : 0),
    top_words, grade, actions,
  };
}
function toMarkdown(r) {
  const lines = [];
  lines.push('# 广告素材合规审查自查报告');
  lines.push('');
  lines.push('- 素材 ' + r.rows_total + ' 条，命中 ' + r.hit_rows + ' 条、共 ' + r.hit_total + ' 处（分级：' + gradeCn(r.grade) + '）');
  if (r.top_words.length) lines.push('- 高频词：' + r.top_words.map((w) => w.word + '×' + w.count).join('、'));
  lines.push('');
  lines.push('## 命中清单');
  rowsHit(r).forEach((row) => lines.push('- ' + row.id + '（' + row.channel + '）：' + row.hits.join('、')));
  if (!r.hit_rows) lines.push('- 无命中');
  lines.push('');
  lines.push('## 优先动作');
  r.actions.forEach((a) => lines.push('- ' + a));
  lines.push('');
  lines.push('> 否定语境已排除；审查为启发式口径，涉法表述以法务意见为准。');
  return lines.join('\n');
}
function rowsHit(r) { return r.rows.filter((row) => row.hits.length > 0); }

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) { process.stdout.write('用法: node ad-compliance-scan.mjs --input <csv> [--json] [--out <md>]\n'); return; }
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


export { parseAdComplianceScanJson, analyze as analyzeAdComplianceScan };
