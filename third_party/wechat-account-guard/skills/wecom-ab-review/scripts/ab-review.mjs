#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

const CONTROL_SET = ['对照', '对照组', 'control', 'a', 'a组'];
const TREAT_SET = ['试验', '试验组', '实验', '实验组', '测试', 'b', 'b组'];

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
  const rawGroup = pick(row, ['组别', '分组']).toLowerCase();
  let group = null;
  if (CONTROL_SET.indexOf(rawGroup) >= 0) group = '对照';
  else if (TREAT_SET.indexOf(rawGroup) >= 0) group = '试验';
  return {
    plan: pick(row, ['方案', '方案名', '实验名']),
    group, raw_group: rawGroup,
    sent: toNum(pick(row, ['触达', '触达数']), '触达'),
    open: toNum(pick(row, ['开口', '开口数']), '开口'),
    deal: optNum(row, ['成交', '成交数'], 0),
  };
}
function parseRows(raw) {
  if (!Array.isArray(raw)) throw new Error('输入必须是行数组');
  const rows = raw.map(normalizeRow);
  if (!rows.length) throw new Error('清单为空，请提供至少一行数据');
  for (const row of rows) {
    if (!row.plan) throw new Error('存在缺「方案」的行');
    if (!row.group) throw new Error('存在无法识别的组别「' + row.raw_group + '」');
  }
  return rows;
}
function parseAbReviewJson(text) { return parseRows(JSON.parse(text)); }
function parseCsv(text) { return parseRows(parseCsvText(text)); }
function analyze(rows) {
  const plans = new Map();
  rows.forEach((row) => {
    if (!plans.has(row.plan)) plans.set(row.plan, {});
    plans.get(row.plan)[row.group] = row;
  });
  const valid = [];
  const incomplete = [];
  plans.forEach((groups, plan) => {
    const control = groups['对照'];
    const treat = groups['试验'];
    if (!control || !treat) {
      incomplete.push({ plan, reason: !control ? '缺对照组' : '缺试验组' });
      return;
    }
    if (control.sent <= 0 || treat.sent <= 0) {
      incomplete.push({ plan, reason: '存在触达为 0 的组' });
      return;
    }
    const rc = control.open / control.sent;
    const rt = treat.open / treat.sent;
    const lift_pp = Math.round((rt - rc) * 1000) / 10;
    const winner = lift_pp > 0 ? '试验' : lift_pp < 0 ? '对照' : '持平';
    valid.push({
      plan,
      control_open: pct(rc), treat_open: pct(rt), lift_pp, winner,
      note: Math.abs(lift_pp) < 2 ? '差距小于 2 个百分点，延长观察或加大样本' : '',
      control_deal_rate: pct(control.deal / control.sent),
      treat_deal_rate: pct(treat.deal / treat.sent),
    });
  });
  const winners = valid.filter((r) => r.winner === '试验').length;
  const avg_lift_pp = valid.length ? Math.round((valid.reduce((acc, r) => acc + r.lift_pp, 0) / valid.length) * 10) / 10 : 0;
  let best_plan = null;
  valid.forEach((r) => { if (!best_plan || r.lift_pp > best_plan.lift_pp) best_plan = r; });
  const grade = !valid.length ? 'unknown' : avg_lift_pp >= 2 ? 'green' : avg_lift_pp > 0 ? 'yellow' : 'red';
  const actions = valid.map((r) => '【' + r.plan + '】对照 ' + r.control_open + '% vs 试验 ' + r.treat_open + '%（提升 ' + r.lift_pp + 'pp）：'
    + (r.winner === '试验' ? '沉淀进话术库' : r.winner === '对照' ? '回滚试验组文案' : '保持观察'));
  incomplete.forEach((r) => actions.push('【' + r.plan + '】' + r.reason + '：补齐两组数据后再对比'));
  return {
    plans_total: plans.size, valid, valid_count: valid.length,
    winners, avg_lift_pp,
    best_plan: best_plan ? best_plan.plan : null,
    incomplete, grade, actions,
  };
}
function toMarkdown(r) {
  const lines = [];
  lines.push('# 群发 A/B 与触达复盘自查报告');
  lines.push('');
  lines.push('- 方案 ' + r.plans_total + ' 个，有效对比 ' + r.valid_count + ' 个；试验组获胜 ' + r.winners + ' 个，平均提升 ' + r.avg_lift_pp + 'pp（分级：' + gradeCn(r.grade) + '）');
  if (r.best_plan) lines.push('- 最优方案：' + r.best_plan);
  lines.push('');
  lines.push('## 方案对比');
  r.valid.forEach((v) => lines.push('- ' + v.plan + '：对照 ' + v.control_open + '% vs 试验 ' + v.treat_open + '%，提升 ' + v.lift_pp + 'pp（' + v.winner + '）' + (v.note ? '；' + v.note : '')));
  lines.push('');
  lines.push('## 优先动作');
  r.actions.forEach((a) => lines.push('- ' + a));
  lines.push('');
  lines.push('> 提升 ≥2 个百分点视为有效，为启发式口径；两组客群必须一致。');
  return lines.join('\n');
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) { process.stdout.write('用法: node ab-review.mjs --input <csv> [--json] [--out <md>]\n'); return; }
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


export { parseAbReviewJson, analyze as analyzeAbReview };
