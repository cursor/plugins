#!/usr/bin/env node
// 企微申诉材料清单确定性检查：只做完成度算术与阈值分级，不做主观判断。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['check_item', 'status', 'owner', 'note'];

export const FIXED_ITEMS = Object.freeze([
  '违规类型确认',
  '受限功能清单',
  '证据材料目录',
  '整改措施说明',
  '申诉说明书',
  '内部责任人',
  '进度台账',
  '复发预防措施',
]);

export const BENCHMARKS = Object.freeze({ green: 85, yellow: 60 });

const ACTIONS = Object.freeze({
  违规类型确认: '核对限制通知原文，写清违规类型与触发时间，不确定的写「待确认」',
  受限功能清单: '列出受影响功能（加客、群发等）与开始时间，逐项确认当前状态',
  证据材料目录: '整理后台操作记录、沟通截图等证据，标注来源与采集时间',
  整改措施说明: '写明已执行的整改动作与对应证据，避免空话',
  申诉说明书: '按官方申诉入口要求撰写说明，事实与请求分开表述',
  内部责任人: '指定申诉跟进责任人与备份联系人，写清联系方式',
  进度台账: '建立申诉进度台账，记录每次提交与反馈时间',
  复发预防措施: '写明复发预防动作（频控、话术审核），纳入日常 SOP',
});

function normalizeStatus(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (!value) return { status: 'todo', note: '状态未填' };
  if (['done', '完成', '已完成', 'ok', 'yes', '有'].includes(value)) return { status: 'done' };
  if (['todo', '未完成', '待办', '未做', 'no', '缺'].includes(value)) return { status: 'todo' };
  if (['unknown', '未知', '待确认'].includes(value)) return { status: 'unknown' };
  return { status: 'unknown', note: '状态无法识别' };
}

function parseChecklist(text, label) {
  const lines = String(text).replace(/^\uFEFF/, '').split(/\r?\n/).filter((line) => line.trim());
  if (lines.length < 2) throw new Error('CSV 至少需要表头和一行数据');
  const header = lines[0].split(',').map((cell) => cell.trim().toLowerCase());
  const missing = REQUIRED_COLUMNS.filter((col) => !header.includes(col));
  if (missing.length) throw new Error(`缺少必填列：${missing.join(', ')}`);
  const rows = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cells = lines[i].split(',').map((cell) => cell.trim());
    const row = {};
    header.forEach((col, idx) => {
      row[col] = cells[idx] === undefined ? '' : cells[idx];
    });
    const checkItem = String(row.check_item || '').slice(0, 60).trim();
    if (!checkItem) throw new Error(`第 ${i + 1} 行 check_item 为空`);
    const normalized = normalizeStatus(row.status);
    rows.push({
      check_item: checkItem,
      status: normalized.status,
      status_note: normalized.note || '',
      owner: String(row.owner || '').slice(0, 40).trim() || '未登记',
      note: String(row.note || '').slice(0, 200).trim(),
      custom: !FIXED_ITEMS.includes(checkItem),
    });
  }
  return rows;
}

export function parseAppealCsv(text) {
  return parseChecklist(text, 'appeal');
}

export function parseAppealJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    const checkItem = String(item.check_item || '').slice(0, 60).trim();
    if (!checkItem) throw new Error(`第 ${index + 1} 条 check_item 为空`);
    const normalized = normalizeStatus(item.status);
    return {
      check_item: checkItem,
      status: normalized.status,
      status_note: normalized.note || '',
      owner: String(item.owner || '').slice(0, 40).trim() || '未登记',
      note: String(item.note || '').slice(0, 200).trim(),
      custom: !FIXED_ITEMS.includes(checkItem),
    };
  });
}

export function analyzeAppeal(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的清单行');
  const seen = new Set(rows.map((row) => row.check_item));
  const filled = [...rows];
  for (const fixed of FIXED_ITEMS) {
    if (!seen.has(fixed)) {
      filled.push({ check_item: fixed, status: 'todo', status_note: '', owner: '未登记', note: '', custom: false, fromTemplate: true });
    }
  }
  const total = filled.length;
  const doneCount = filled.filter((row) => row.status === 'done').length;
  const score = total ? Math.round((doneCount / total) * 1000) / 10 : 0;
  let grade = 'red';
  if (score >= BENCHMARKS.green) grade = 'green';
  else if (score >= BENCHMARKS.yellow) grade = 'yellow';
  const todos = filled.filter((row) => row.status !== 'done');
  const actions = todos
    .filter((row) => !row.custom && ACTIONS[row.check_item])
    .map((row) => `【${row.check_item}】${ACTIONS[row.check_item]}`);
  for (const row of todos.filter((item) => item.custom)) {
    actions.push(`【${row.check_item}】自定义清单项未完成，请人工确认完成口径`);
  }
  return {
    items: filled,
    total,
    done_count: doneCount,
    score,
    grade,
    custom_count: rows.filter((row) => row.custom).length,
    actions,
    notes: [
      '完成度阈值为启发式自查口径，不是企业微信官方标准。',
      '清单中缺录的固定项按 todo 计入并标注 owner 为「未登记」；自定义行会进入结果并带提示。',
      '申诉结果由平台审核决定，本清单不承诺解封。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 申诉材料自查结果');
  lines.push('');
  lines.push(`> 完成度 ${result.score}%（${result.grade}）；阈值 ≥85 绿、60–84 黄、<60 红，为启发式口径。`);
  lines.push('');
  lines.push('| 清单项 | 状态 | 责任人 | 备注 |');
  lines.push('| --- | --- | --- | --- |');
  for (const item of result.items) {
    lines.push(`| ${item.check_item}${item.custom ? '（自定义）' : ''} | ${item.status} | ${item.owner} | ${item.note || item.status_note || '—'} |`);
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 待补动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：仅走官方申诉入口，不承诺解封结果，不提供绕过风控的方法。');
  return `${lines.join('\n')}\n`;
}

function readInput(file) {
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch {
    throw new Error(`无法读取输入文件：${file}`);
  }
  const trimmed = text.trim();
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseAppealJson(trimmed);
  return parseAppealCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/appeal-check.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: check_item, status, owner, note',
      'status 取值: done/todo/unknown（中文别名均可）；缺录固定项按 todo 计入',
      '阈值: 完成度 ≥85 绿 / 60–84 黄 / <60 红',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供申诉清单 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeAppeal(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[appeal-check] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
