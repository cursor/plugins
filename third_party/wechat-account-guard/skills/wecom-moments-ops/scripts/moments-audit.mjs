#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

const PILLARS = [['信任', 40], ['价值', 30], ['活动', 20], ['生活', 10]];
const ALIAS = {
  '信任': '信任', '信任型': '信任', '人设': '信任',
  '价值': '价值', '价值型': '价值', '干货': '价值', '知识': '价值',
  '活动': '活动', '活动型': '活动', '促销': '活动',
  '生活': '生活', '生活型': '生活', '日常': '生活',
};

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
  const raw = pick(row, ['支柱', '内容支柱', '类型']);
  const pillar = ALIAS[raw] || null;
  return {
    date: pick(row, ['日期', 'day']),
    raw_pillar: raw, pillar,
    text: pick(row, ['内容摘要', '摘要', '内容']),
    likes: optNum(row, ['互动数', '互动'], 0),
  };
}
function parseRows(raw) {
  if (!Array.isArray(raw)) throw new Error('输入必须是行数组');
  const rows = raw.map(normalizeRow);
  if (!rows.length) throw new Error('清单为空，请提供至少一行数据');
  for (const row of rows) {
    if (!row.raw_pillar) throw new Error('存在缺「支柱」的行');
  }
  return rows;
}
function parseMomentsAuditJson(text) { return parseRows(JSON.parse(text)); }
function parseCsv(text) { return parseRows(parseCsvText(text)); }
function analyze(rows) {
  const counts = {};
  const customs = [];
  rows.forEach((row) => {
    if (!row.pillar) { customs.push(row.raw_pillar); return; }
    counts[row.pillar] = (counts[row.pillar] || 0) + 1;
  });
  const total = rows.length - customs.length;
  const pillars = PILLARS.map(([name, target]) => {
    const count = counts[name] || 0;
    const share = total ? pct(count / total) : 0;
    const delta = Math.round((share - target) * 10) / 10;
    const level = Math.abs(delta) >= 20 ? 'red' : Math.abs(delta) >= 10 ? 'yellow' : 'green';
    return { pillar: name, target, count, share, delta, level };
  });
  const missing = pillars.filter((p) => p.count === 0).map((p) => p.pillar);
  const maxAbs = pillars.reduce((acc, p) => Math.max(acc, Math.abs(p.delta)), 0);
  const grade = missing.length >= 2 ? 'red'
    : missing.length === 1 ? 'yellow'
    : maxAbs >= 20 ? 'red'
    : maxAbs >= 10 ? 'yellow' : 'green';
  const actions = [];
  pillars.forEach((p) => {
    if (p.count === 0) actions.push('【' + p.pillar + '】本期没有该支柱内容：按目标配比补充排期');
    else if (p.delta >= 10) actions.push('【' + p.pillar + '】占比 ' + p.share + '%，高于目标 ' + p.target + '%：适当减少该支柱');
    else if (p.delta <= -10) actions.push('【' + p.pillar + '】占比 ' + p.share + '%，低于目标 ' + p.target + '%：增加该支柱内容');
  });
  if (customs.length) actions.push('存在非标准支柱「' + Array.from(new Set(customs)).join('、') + '」：并入四支柱之一或确认新增支柱');
  return {
    total: rows.length, counted: total, pillars, missing_pillars: missing,
    custom_pillars: Array.from(new Set(customs)), likes_total: rows.reduce((acc, r) => acc + r.likes, 0),
    grade, actions,
  };
}
function toMarkdown(r) {
  const lines = [];
  lines.push('# 朋友圈内容编排自查报告');
  lines.push('');
  lines.push('- 内容 ' + r.total + ' 条，互动 ' + r.likes_total + ' 次（分级：' + gradeCn(r.grade) + '）');
  r.pillars.forEach((p) => lines.push('- ' + p.pillar + '：目标 ' + p.target + '%，实际 ' + p.share + '%（' + p.count + ' 条，' + gradeCn(p.level) + '）'));
  lines.push('');
  lines.push('## 优先动作');
  r.actions.forEach((a) => lines.push('- ' + a));
  lines.push('');
  lines.push('> 配比目标（信任 40、价值 30、活动 20、生活 10）为启发式口径；内容遵守广告法，不承诺互动提升。');
  return lines.join('\n');
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) { process.stdout.write('用法: node moments-audit.mjs --input <csv> [--json] [--out <md>]\n'); return; }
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


export { parseMomentsAuditJson, analyze as analyzeMomentsAudit };
