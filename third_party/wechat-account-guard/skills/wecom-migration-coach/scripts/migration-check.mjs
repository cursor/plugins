#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

const FIXED_ITEMS = [
  '现状盘点',
  '数据导出',
  '客户映射',
  '权益承接',
  '话术与资料移交',
  '排期与灰度',
  '回滚预案',
  '验收复盘',
];
const ACTION_HINTS = {
  '现状盘点': '先清点存量客户数、群数与在途商机，形成基线',
  '数据导出': '用官方后台导出客户与群清单，核对字段完整率',
  '客户映射': '建立旧所属与新所属映射表，避免漏接',
  '权益承接': '会员权益与在途订单逐条登记承接人',
  '话术与资料移交': '交接常用话术、产品资料与历史备注',
  '排期与灰度': '按部门灰度迁移，先小范围验证再全量',
  '回滚预案': '明确迁移失败的回滚步骤与责任人',
  '验收复盘': '迁移后抽样验证数据完整率与客户可触达率',
};
const DONE_SET = new Set(['done', '完成', '已完成', '是', '已配置']);
const PENDING_SET = new Set(['todo', '待办', '未完成', '未开始', '否']);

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

function normalizeStatus(raw) {
  const v = String(raw == null ? '' : raw).trim().toLowerCase();
  if (v === '') return { status: 'todo', status_note: '状态未填' };
  if (DONE_SET.has(v)) return { status: 'done' };
  if (v === '未知' || v === 'unknown') return { status: 'unknown' };
  if (PENDING_SET.has(v)) return { status: 'todo' };
  return { status: 'todo', status_note: '未识别状态「' + String(raw).trim() + '」按待办处理' };
}
function normalizeRow(row) {
  const name = pick(row, ['check_item', '检查项', '项目', '清单项']);
  const st = normalizeStatus(pick(row, ['status', '状态']));
  return {
    check_item: name,
    status: st.status,
    owner: pick(row, ['owner', '负责人']) || '未登记',
    note: pick(row, ['note', '备注']),
    status_note: st.status_note || '',
  };
}
function parseRows(raw) {
  if (!Array.isArray(raw)) throw new Error('输入必须是行数组');
  const rows = raw.map(normalizeRow);
  if (!rows.length) throw new Error('清单为空，请提供至少一行数据');
  return rows;
}
function parseMigrationCheckJson(text) { return parseRows(JSON.parse(text)); }
function parseCsv(text) { return parseRows(parseCsvText(text)); }
function analyze(rows) {
  const seen = new Map();
  const customs = [];
  rows.forEach((row) => {
    if (!row.check_item) { customs.push({ name: '(未命名)', note: row.note }); return; }
    if (FIXED_ITEMS.indexOf(row.check_item) >= 0) {
      if (!seen.has(row.check_item)) seen.set(row.check_item, row);
    } else {
      customs.push({ name: row.check_item, note: row.note });
    }
  });
  const missing = FIXED_ITEMS.filter((item) => !seen.has(item));
  let done = 0;
  let todo = 0;
  let unknown = 0;
  const actions = [];
  const details = [];
  for (const item of FIXED_ITEMS) {
    const row = seen.get(item);
    if (!row) {
      todo += 1;
      actions.push('【' + item + '】' + (ACTION_HINTS[item] || '补充该检查项'));
      details.push({ check_item: item, status: 'todo', owner: '未登记', from_template: true, note: '' });
      continue;
    }
    if (row.status === 'unknown') unknown += 1;
    else if (row.status === 'done') done += 1;
    else {
      todo += 1;
      actions.push('【' + item + '】' + (ACTION_HINTS[item] || '推进该检查项'));
    }
    details.push({ check_item: item, status: row.status, owner: row.owner, from_template: false, note: row.note, status_note: row.status_note });
  }
  const total = FIXED_ITEMS.length;
  const completion = Math.round((done / total) * 100);
  const grade = completion >= 85 ? 'green' : completion >= 60 ? 'yellow' : 'red';
  return {
    total, done_count: done, todo_count: todo, unknown_count: unknown,
    custom_count: customs.length, completion, grade, missing_items: missing,
    actions, details,
    custom_rows: customs.map((c) => ({ check_item: c.name, hint: '自定义项请按企业实际清单补充核对' })),
  };
}
function toMarkdown(r) {
  const lines = [];
  lines.push('# 数据迁移与资产交接自查报告');
  lines.push('');
  lines.push('- 完成度评分：' + r.completion + ' / 100（分级：' + gradeCn(r.grade) + '）');
  lines.push('- 清单统计：done ' + r.done_count + '、todo ' + r.todo_count + '、unknown ' + r.unknown_count + '、自定义 ' + r.custom_count);
  if (r.missing_items.length) lines.push('- 缺录清单：' + r.missing_items.join('、'));
  lines.push('');
  lines.push('## 待办动作');
  r.actions.forEach((a) => lines.push('- ' + a));
  lines.push('');
  lines.push('> 阈值为启发式自查口径，不是企业微信官方标准；缺录项按待办计入。');
  return lines.join('\n');
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) { process.stdout.write('用法: node migration-check.mjs --input <csv> [--json] [--out <md>]\n'); return; }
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


export { parseMigrationCheckJson, analyze as analyzeMigrationCheck };
