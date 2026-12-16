#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

const TIER_TARGETS = [['核心', 80, 60], ['成长', 60, 40], ['培育', 40, 20]];
const TIER_ALIAS = { '核心': '核心', '旗舰': '核心', '重点': '核心', '成长': '成长', '培育': '培育', '普通': '培育', '新': '培育', '新签': '培育' };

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
  const rawTier = pick(row, ['等级', '级别']);
  return {
    name: pick(row, ['经销商', '名称']) || '(未命名)',
    raw_tier: rawTier,
    tier: TIER_ALIAS[rawTier] || null,
    days: toNum(pick(row, ['月活跃天数', '活跃天数']), '月活跃天数'),
    sales: toNum(pick(row, ['月动销', '动销']), '月动销'),
    payment: optNum(row, ['月回款', '回款'], 0),
  };
}
function parseRows(raw) {
  if (!Array.isArray(raw)) throw new Error('输入必须是行数组');
  const rows = raw.map(normalizeRow);
  if (!rows.length) throw new Error('清单为空，请提供至少一行数据');
  return rows;
}
function parseDealerAuditJson(text) { return parseRows(JSON.parse(text)); }
function parseCsv(text) { return parseRows(parseCsvText(text)); }
function analyze(rows) {
  const customs = rows.filter((r) => !r.tier).map((r) => r.raw_tier);
  const tiers = TIER_TARGETS.map(([name, ahi, slo]) => {
    const list = rows.filter((r) => r.tier === name);
    const active_count = list.filter((r) => r.days >= 5).length;
    const sell_count = list.filter((r) => r.sales > 0).length;
    const active_ratio = pct(list.length ? active_count / list.length : 0);
    const sell_ratio = pct(list.length ? sell_count / list.length : 0);
    const active_level = list.length ? levelOf(active_ratio / 100, ahi / 100, slo / 100) : 'unknown';
    const sell_level = list.length ? levelOf(sell_ratio / 100, ahi / 100, slo / 100) : 'unknown';
    return {
      tier: name, dealers: list.length, active_count, sell_count,
      active_ratio, sell_ratio, active_level, sell_level,
      level: worst([active_level, sell_level]),
      targets: '活跃/动销 ' + slo + '-' + ahi + '%',
    };
  });
  const present = tiers.filter((t) => t.dealers > 0);
  const missing_tiers = tiers.filter((t) => t.dealers === 0).map((t) => t.tier);
  const grade = worst(present.map((t) => t.level));
  const actions = [];
  tiers.forEach((t) => {
    if (!t.dealers) return;
    if (t.sell_level !== 'green') actions.push('【' + t.tier + '】动销率 ' + t.sell_ratio + '%（目标 ' + t.targets + '）：先跟进未动销名单，再谈返利政策');
    if (t.active_level !== 'green') actions.push('【' + t.tier + '】活跃率 ' + t.active_ratio + '%（目标 ' + t.targets + '）：检查触达频控与联系人覆盖');
  });
  if (customs.length) actions.push('存在非标准等级「' + Array.from(new Set(customs)).join('、') + '」：并入核心/成长/培育之一');
  return { rows_total: rows.length, tiers, missing_tiers, custom_tiers: Array.from(new Set(customs)), grade, actions };
}
function toMarkdown(r) {
  const lines = [];
  lines.push('# 经销商分级运营自查报告');
  lines.push('');
  lines.push('- 经销商 ' + r.rows_total + ' 家（分级：' + gradeCn(r.grade) + '）');
  r.tiers.forEach((t) => lines.push('- ' + t.tier + '：' + t.dealers + ' 家，活跃率 ' + t.active_ratio + '%、动销率 ' + t.sell_ratio + '%（' + gradeCn(t.level) + '）'));
  lines.push('');
  lines.push('## 优先动作');
  r.actions.forEach((a) => lines.push('- ' + a));
  lines.push('');
  lines.push('> 分级阈值（核心 80/60、成长 60/40、培育 40/20）为启发式口径；政策以合同为准。');
  return lines.join('\n');
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) { process.stdout.write('用法: node dealer-audit.mjs --input <csv> [--json] [--out <md>]\n'); return; }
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


export { parseDealerAuditJson, analyze as analyzeDealerAudit };
