#!/usr/bin/env node
// 企微门店导购 SOP 完整度检查：只做四项配置算术，不做自动加客。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['store', 'code_set', 'guide_task', 'member_visit_plan', 'repurchase_reminder'];

export const BENCHMARKS = Object.freeze({ green: 85, yellow: 60 });

export const ITEM_KEYS = Object.freeze(['code_set', 'guide_task', 'member_visit_plan', 'repurchase_reminder']);

const ITEM_LABELS = Object.freeze({
  code_set: '一店一码',
  guide_task: '导购任务',
  member_visit_plan: '会员到店方案',
  repurchase_reminder: '复购提醒',
});

function normalizeDone(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (['done', '完成', '已完成', 'yes', '有'].includes(value)) return 'done';
  if (['todo', '未完成', '待办', 'no', '缺', '未配置'].includes(value)) return 'todo';
  if (['unknown', '未知', '待确认'].includes(value)) return 'unknown';
  return value ? 'unknown' : 'missing';
}

function parseRow(item, index) {
  const store = String(item.store || '').slice(0, 60).trim();
  if (!store) throw new Error(`第 ${index + 1} 条 store 为空`);
  const states = {};
  for (const key of ITEM_KEYS) {
    states[key] = normalizeDone(item[key]);
  }
  return { store, ...states };
}

export function parseStoreCsv(text) {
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
    rows.push(parseRow(row, i - 1));
  }
  return rows;
}

export function parseStoreJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

export function analyzeStore(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的门店数据行');
  const stores = rows.map((row) => {
    const doneCount = ITEM_KEYS.filter((key) => row[key] === 'done').length;
    const score = Math.round((doneCount / 4) * 1000) / 10;
    const gaps = ITEM_KEYS
      .filter((key) => row[key] !== 'done')
      .map((key) => (row[key] === 'unknown' ? `${ITEM_LABELS[key]}待确认` : `${ITEM_LABELS[key]}未配置`));
    return {
      ...row,
      done_count: doneCount,
      score,
      gaps,
    };
  });
  const avgScore = Math.round((stores.reduce((sum, row) => sum + row.score, 0) / stores.length) * 10) / 10;
  let grade = 'red';
  if (avgScore >= BENCHMARKS.green) grade = 'green';
  else if (avgScore >= BENCHMARKS.yellow) grade = 'yellow';
  const actions = [];
  const noCode = stores.filter((row) => row.code_set !== 'done');
  if (noCode.length) actions.push(`${noCode.length} 家门店缺一店一码：按场景补渠道活码，备注写「渠道-门店-位置」`);
  const noTask = stores.filter((row) => row.guide_task !== 'done');
  if (noTask.length) actions.push(`${noTask.length} 家门店缺导购任务卡：先上「新增添加/沉睡唤醒/到店邀约」三件任务最小版`);
  const noVisit = stores.filter((row) => row.member_visit_plan !== 'done');
  if (noVisit.length) actions.push(`${noVisit.length} 家门店缺会员到店方案：按会员分层配权益与邀约话术，权益前置`);
  const noRepurchase = stores.filter((row) => row.repurchase_reminder !== 'done');
  if (noRepurchase.length) actions.push(`${noRepurchase.length} 家门店缺复购提醒：按消耗周期设提醒节奏（如到期前 7 天）`);
  if (grade === 'green') actions.push('门店 SOP 完整：店长周检任务完成度，结果进周复盘');
  return {
    stores,
    avg_score: avgScore,
    grade,
    actions,
    notes: [
      '完成度阈值为启发式自查口径，不是企业微信官方标准。',
      '门店完成度 = 四项（一店一码/导购任务/会员到店/复购提醒）done 数 ÷ 4；空值与 todo 记缺口，unknown 记「待确认」。',
      '活码与离职继承用企业微信官方能力；促销与折扣由店长确认，不承诺到店率提升。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 门店导购 SOP 完整度诊断');
  lines.push('');
  lines.push(`> 平均完成度 ${result.avg_score}%（${result.grade}）；阈值 ≥85 绿、60–84 黄，为启发式口径。`);
  lines.push('');
  lines.push('| 门店 | 一店一码 | 导购任务 | 会员到店 | 复购提醒 | 完成度 | 缺口 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const store of result.stores) {
    lines.push(
      `| ${store.store} | ${store.code_set} | ${store.guide_task} | ${store.member_visit_plan} | ${store.repurchase_reminder} | ${store.score}% | ${store.gaps.join('；') || '—'} |`,
    );
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 落地动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：活码与离职继承用官方能力；促销与折扣由店长确认；不提供批量自动加客或群发外挂工具。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseStoreJson(trimmed);
  return parseStoreCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/store-guide.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: store, code_set, guide_task, member_visit_plan, repurchase_reminder',
      '取值: done/todo/unknown（中文别名均可；空值记缺口）',
      '阈值: 平均完成度 ≥85 绿 / 60–84 黄 / <60 红',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供门店台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeStore(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[store-guide] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
