#!/usr/bin/env node
// 企微入离职交接完成度计算：只做交接数据的确定性计算；客户与客户群分配以官方离职继承流程为准。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = [
  'member',
  'customers_total',
  'customers_inherited',
  'groups_total',
  'groups_inherited',
  'materials_done',
];

const BENCHMARKS = Object.freeze({ green: 85, yellow: 60 });

export const BOUNDARY_TEXT = '客户与客户群的分配通过企业微信管理后台「离职继承」执行（在职转接用「在职继承」），结果以官方说明为准；离职继承不含聊天记录，聊天记录留存依赖会话存档；不提供账号买卖、密码共享或绕过实名规则的方法。';

const MATERIALS_ALIAS = Object.freeze({
  done: 'done', 完成: 'done', 是: 'done', 已完成: 'done', true: 'done', '1': 'done',
  todo: 'todo', 未完成: 'todo', 否: 'todo', 待办: 'todo', false: 'todo', '0': 'todo',
  unknown: 'unknown', 未知: 'unknown', 不确定: 'unknown',
});

const MATERIALS_LABELS = Object.freeze({ done: '已完成', todo: '待办', unknown: '未知' });

function parseCount(value, where, field) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!/^\d+$/.test(text)) throw new Error(`${where} ${field} 必须是非负整数`);
  return Number(text);
}

function parseMaterials(value, where) {
  const key = String(value || '').trim().toLowerCase();
  const mapped = MATERIALS_ALIAS[key] || MATERIALS_ALIAS[String(value || '').trim()];
  if (!mapped) throw new Error(`${where} materials_done 必须是 done/todo/unknown（或 完成/未完成/未知）`);
  return mapped;
}

function checkRows(rows) {
  const members = [];
  const warnings = [];
  const actions = [];

  rows.forEach((row, index) => {
    const where = `第 ${index + 1} 行`;
    const member = String(row.member || '').slice(0, 30).trim();
    if (!member) throw new Error(`${where} member 为空`);
    const customers_total = parseCount(row.customers_total, where, 'customers_total');
    const customers_inherited = parseCount(row.customers_inherited, where, 'customers_inherited');
    const groups_total = parseCount(row.groups_total, where, 'groups_total');
    const groups_inherited = parseCount(row.groups_inherited, where, 'groups_inherited');
    if (customers_inherited > customers_total) throw new Error(`${where} ${member} 的 customers_inherited 超过 customers_total`);
    if (groups_inherited > groups_total) throw new Error(`${where} ${member} 的 groups_inherited 超过 groups_total`);
    const materials = parseMaterials(row.materials_done, where);

    const cust_ratio = customers_total > 0 ? Math.round((customers_inherited / customers_total) * 100) : null;
    const group_ratio = groups_total > 0 ? Math.round((groups_inherited / groups_total) * 100) : null;
    const parts = [];
    if (cust_ratio !== null) parts.push(cust_ratio);
    if (group_ratio !== null) parts.push(group_ratio);
    if (materials !== 'unknown') parts.push(materials === 'done' ? 100 : 0);
    const completion = parts.length ? Math.round(parts.reduce((sum, part) => sum + part, 0) / parts.length) : null;
    const grade = completion === null ? 'unknown' : completion >= BENCHMARKS.green ? 'green' : completion >= BENCHMARKS.yellow ? 'yellow' : 'red';

    if (customers_total === 0 || groups_total === 0) {
      warnings.push({
        member,
        detail: `${member} 客户或客户群总数为 0，该段比例按未知处理`,
        action: `确认 ${member} 名下客户与客户群的真实数量后重算`,
      });
    }
    if (materials === 'unknown') {
      warnings.push({
        member,
        detail: `${member} 交接材料状态未知`,
        action: `确认 ${member} 的交接材料（客户备注、跟进要点、权限清单）是否完成`,
      });
    }
    if (completion !== null && completion < 100) {
      actions.push(`用管理后台「离职继承」把 ${member} 未分配的客户与客户群分配给接替成员（结果以官方说明为准）`);
    }
    if (materials === 'todo') {
      actions.push(`补齐 ${member} 的交接材料：客户备注、跟进记录要点、账号权限清单`);
    }

    members.push({
      member,
      customers_total,
      customers_inherited,
      cust_ratio,
      groups_total,
      groups_inherited,
      group_ratio,
      materials,
      completion,
      grade,
    });
  });

  const known = members.filter((entry) => entry.completion !== null);
  const average = known.length
    ? Math.round(known.reduce((sum, entry) => sum + entry.completion, 0) / known.length)
    : null;
  const summary = {
    members: members.length,
    green: members.filter((entry) => entry.grade === 'green').length,
    yellow: members.filter((entry) => entry.grade === 'yellow').length,
    red: members.filter((entry) => entry.grade === 'red').length,
    unknown: members.filter((entry) => entry.grade === 'unknown').length,
    average_completion: average,
  };
  const grade = summary.red ? 'red' : summary.yellow || summary.unknown ? 'yellow' : 'green';

  return { members, warnings, actions: [...new Set(actions)], summary, grade };
}

export function planHandover(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const checked = checkRows(rows);
  return {
    total: rows.length,
    grade: checked.grade,
    members: checked.members,
    warnings: checked.warnings,
    summary: checked.summary,
    actions: checked.actions,
    benchmark: BENCHMARKS,
    notes: [
      BOUNDARY_TEXT,
      '完成度 =（客户继承比例 + 客户群继承比例 + 材料完成）的均值；总数为 0 的段按未知处理，不计入均值。',
      '台账里不要写员工与客户的个人信息，用姓名缩写或工号标识。',
    ],
  };
}

export function parseHandoverCsv(text) {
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
    rows.push(row);
  }
  return rows;
}

export function parseHandoverJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    return item;
  });
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 企微入离职交接完成度报告');
  lines.push('');
  lines.push(`> ${result.notes[0]}`);
  lines.push('');
  lines.push(`总体：${result.total} 名成员，平均完成度 ${result.summary.average_completion === null ? '未知' : `${result.summary.average_completion}%`}，评级 ${result.grade}（green ${result.summary.green} / yellow ${result.summary.yellow} / red ${result.summary.red} / 未知 ${result.summary.unknown}）。`);
  lines.push('');
  lines.push('| 成员 | 客户继承 | 客户群继承 | 材料 | 完成度 | 评级 |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  for (const entry of result.members) {
    const cust = entry.cust_ratio === null ? '未知' : `${entry.customers_inherited}/${entry.customers_total}（${entry.cust_ratio}%）`;
    const group = entry.group_ratio === null ? '未知' : `${entry.groups_inherited}/${entry.groups_total}（${entry.group_ratio}%）`;
    lines.push(`| ${entry.member} | ${cust} | ${group} | ${MATERIALS_LABELS[entry.materials]} | ${entry.completion === null ? '未知' : `${entry.completion}%`} | ${entry.grade} |`);
  }
  if (result.warnings.length) {
    lines.push('');
    lines.push('### 数据提示');
    for (const warning of result.warnings) {
      lines.push(`- ${warning.detail} → ${warning.action}`);
    }
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 交接推进动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：离职继承不含聊天记录，聊天记录留存依赖会话存档；不提供账号买卖、密码共享或绕过实名规则的方法；分配结果以企业微信官方说明为准。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseHandoverJson(trimmed);
  return parseHandoverCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/handover-plan.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: member, customers_total, customers_inherited, groups_total, groups_inherited, materials_done',
      '完成度 =（客户继承比例 + 客户群继承比例 + 材料完成）均值；≥85 green、≥60 yellow。',
      '客户与客户群分配通过企业微信管理后台「离职继承」执行，结果以官方说明为准；离职继承不含聊天记录。',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供交接台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = planHandover(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[handover-plan] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
