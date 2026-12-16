#!/usr/bin/env node
// 企微 SSO 与部署评估自查：只做清单完成度算术，不代办部署。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['check_item', 'status', 'owner', 'note'];

export const FIXED_ITEMS = Object.freeze([
  '需求与合规依据',
  '部署形态选型',
  '账号体系映射',
  '成本测算',
  '数据出域核验',
  '运维与责任边界',
  '灰度与回滚方案',
  '实施排期',
]);

export const BENCHMARKS = Object.freeze({ green: 85, yellow: 60 });

const ACTIONS = Object.freeze({
  需求与合规依据: '书面确认统一登录与数据出域的合规依据（等保、监管、集团要求），写清范围',
  部署形态选型: '对比官方云端、专属部署、私有化的能力边界与适用场景，先合规后成本',
  账号体系映射: '以唯一工号或员工 ID 为锚点建企微与 IdP 的映射表，映射错误会导致登录错乱',
  成本测算: '按许可、实施、运维三块框架化测算，私有化另算硬件与机房',
  数据出域核验: '逐项对照官方部署形态的数据边界能力核验合规要求',
  运维与责任边界: '写清企业与官方各自承担的运维责任，边界进合同与运维手册',
  灰度与回滚方案: '选一个部门试点验证登录与权限，全量切换前保留回滚方案',
  实施排期: '按账号治理、IdP 对接、灰度切换分阶段排期，复杂集团预留数月',
});

function normalizeStatus(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (!value) return { status: 'todo', note: '状态未填' };
  if (['done', '完成', '已完成', 'ok', 'yes', '有'].includes(value)) return { status: 'done' };
  if (['todo', '未完成', '待办', '未做', 'no', '缺'].includes(value)) return { status: 'todo' };
  if (['unknown', '未知', '待确认'].includes(value)) return { status: 'unknown' };
  return { status: 'unknown', note: '状态无法识别' };
}

function parseChecklistRow(item, index) {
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
}

export function parseSsoCsv(text) {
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
    rows.push(parseChecklistRow(row, i - 1));
  }
  return rows;
}

export function parseSsoJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseChecklistRow);
}

export function analyzeSso(rows) {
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
      '缺录的固定项按 todo 计入并标注 owner 为「未登记」；自定义行会进入结果并带提示。',
      'SSO、私有化与专属部署以企业微信官方提供为准，方案由 IT 与安全负责人确认，本工具不代办。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## SSO 与部署评估自查');
  lines.push('');
  lines.push(`> 完成度 ${result.score}%（${result.grade}）；阈值 ≥85 绿、60–84 黄、<60 红，为启发式口径。`);
  lines.push('');
  lines.push('| 评估项 | 状态 | 责任人 | 备注 |');
  lines.push('| --- | --- | --- | --- |');
  for (const item of result.items) {
    lines.push(`| ${item.check_item}${item.custom ? '（自定义）' : ''} | ${item.status} | ${item.owner} | ${item.note || item.status_note || '—'} |`);
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 推进动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：部署能力以官方提供为准；不代办部署、不承诺部署结果，方案由 IT 与安全确认。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseSsoJson(trimmed);
  return parseSsoCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/sso-assess.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: check_item, status, owner, note',
      'status 取值: done/todo/unknown（中文别名均可）；缺录固定项按 todo 计入',
      '阈值: 完成度 ≥85 绿 / 60–84 黄 / <60 红',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供部署评估清单 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeSso(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[sso-assess] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
