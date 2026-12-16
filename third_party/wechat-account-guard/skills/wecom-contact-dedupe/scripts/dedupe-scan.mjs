#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';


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
    name: pick(row, ['客户标识', '客户', '客户ID']),
    phone: pick(row, ['手机号', '电话', '手机']),
    wxid: pick(row, ['微信号', '微信ID']),
    owner: pick(row, ['所属成员', '负责人']),
    source: pick(row, ['来源']),
  };
}
function parseRows(raw) {
  if (!Array.isArray(raw)) throw new Error('输入必须是行数组');
  const rows = raw.map(normalizeRow);
  if (!rows.length) throw new Error('清单为空，请提供至少一行数据');
  return rows;
}
function parseDedupeScanJson(text) { return parseRows(JSON.parse(text)); }
function parseCsv(text) { return parseRows(parseCsvText(text)); }
function keyOf(row) {
  const digits = String(row.phone || '').replace(/\D/g, '');
  if (digits.length >= 7) return 'p:' + digits;
  if (row.wxid) return 'w:' + row.wxid.trim().toLowerCase();
  return null;
}
function analyze(rows) {
  const groups = new Map();
  let unmerged = 0;
  rows.forEach((row) => {
    const key = keyOf(row);
    if (!key) { unmerged += 1; return; }
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  });
  const dup = [];
  groups.forEach((list, key) => {
    if (list.length < 2) return;
    const owners = Array.from(new Set(list.map((r) => r.owner).filter(Boolean)));
    dup.push({
      key, count: list.length, owners,
      conflict: owners.length > 1,
      rows: list.map((r) => ({ name: r.name, owner: r.owner, source: r.source })),
    });
  });
  const duplicate_rows = dup.reduce((acc, g) => acc + g.count, 0);
  const conflict_groups = dup.filter((g) => g.conflict).length;
  const duplicate_ratio = pct(rows.length ? duplicate_rows / rows.length : 0);
  const grade = duplicate_ratio > 30 ? 'red' : duplicate_ratio > 5 ? 'yellow' : 'green';
  const actions = dup.map((g) => g.conflict
    ? '【' + g.key.slice(2) + '】' + g.count + ' 条重复且归属冲突（' + g.owners.join('/') + '）：人工确认唯一归属后再合并'
    : '【' + g.key.slice(2) + '】' + g.count + ' 条重复：合并为一条并保留最近互动记录');
  if (unmerged) actions.push('有 ' + unmerged + ' 条档案缺手机号与微信号：先补键值再参与去重');
  return {
    rows_total: rows.length, groups: dup.length, duplicate_rows,
    duplicate_ratio, conflict_groups, unmerged_rows: unmerged,
    duplicate_groups: dup, grade, actions,
  };
}
function toMarkdown(r) {
  const lines = [];
  lines.push('# 客户去重与合并治理自查报告');
  lines.push('');
  lines.push('- 档案 ' + r.rows_total + ' 条：重复组 ' + r.groups + '、重复档案 ' + r.duplicate_rows + ' 条（' + r.duplicate_ratio + '%，分级：' + gradeCn(r.grade) + '）');
  lines.push('- 归属冲突组 ' + r.conflict_groups + ' 个；缺键值档案 ' + r.unmerged_rows + ' 条');
  lines.push('');
  lines.push('## 优先动作');
  r.actions.forEach((a) => lines.push('- ' + a));
  lines.push('');
  lines.push('> 合并前人工确认并保留原始档案；两键都缺的档案不参与合并。');
  return lines.join('\n');
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) { process.stdout.write('用法: node dedupe-scan.mjs --input <csv> [--json] [--out <md>]\n'); return; }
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


export { parseDedupeScanJson, analyze as analyzeDedupeScan };
