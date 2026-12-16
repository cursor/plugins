#!/usr/bin/env node
// 企微工单 SLA 检查：只做超时与升级缺失算术，不做自动改派。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['ticket_id', 'dept', 'status', 'age_hours', 'sla_hours', 'escalated'];

function isNonNegativeNum(value) {
  return Number.isFinite(value) && value >= 0;
}

function normalizeStatus(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (['已完成', 'closed', 'done', '完结'].includes(value)) return 'closed';
  if (['处理中', '待响应', 'open', 'pending', '进行中'].includes(value)) return 'active';
  return 'unknown';
}

function normalizeYesNo(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (['yes', '是', 'y', '已升级'].includes(value)) return 'yes';
  if (['no', '否', 'n', '未升级'].includes(value)) return 'no';
  return 'unknown';
}

function parseRow(item, index) {
  const ticketId = String(item.ticket_id || '').slice(0, 40).trim();
  if (!ticketId) throw new Error(`第 ${index + 1} 条 ticket_id 为空`);
  const age = Number(item.age_hours);
  if (!isNonNegativeNum(age)) throw new Error(`第 ${index + 1} 条 age_hours 不是非负数`);
  const sla = Number(item.sla_hours);
  if (!isNonNegativeNum(sla)) throw new Error(`第 ${index + 1} 条 sla_hours 不是非负数`);
  return {
    ticket_id: ticketId,
    dept: String(item.dept || '').slice(0, 40).trim() || '未登记',
    status: normalizeStatus(item.status),
    age_hours: age,
    sla_hours: sla,
    escalated: normalizeYesNo(item.escalated),
  };
}

export function parseTicketCsv(text) {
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

export function parseTicketJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

export function isBreach(ticket) {
  return ticket.status === 'active' && ticket.sla_hours > 0 && ticket.age_hours > ticket.sla_hours;
}

export function analyzeTicket(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的工单数据行');
  const tickets = rows.map((row) => {
    const breach = isBreach(row);
    const nearDeadline = row.status === 'active' && row.sla_hours > 0 && row.age_hours > row.sla_hours * 0.8 && !breach;
    const escalationMissing = breach && row.escalated === 'no';
    const warns = [];
    if (breach) warns.push(`超时 ${Math.round((row.age_hours - row.sla_hours) * 10) / 10} 小时`);
    if (escalationMissing) warns.push('超时未升级');
    if (nearDeadline) warns.push('临期（>80% SLA）');
    if (row.status === 'unknown') warns.push('状态待归类');
    if (row.escalated === 'unknown') warns.push('升级标记待确认');
    return {
      ...row,
      status_label: row.status === 'closed' ? '已完成' : row.status === 'active' ? '进行中' : '待归类',
      breach,
      near_deadline: nearDeadline,
      escalation_missing: escalationMissing,
      within_sla: row.status === 'closed' && row.sla_hours > 0 && row.age_hours <= row.sla_hours,
      warns,
    };
  });
  const total = tickets.length;
  const activeCount = tickets.filter((row) => row.status === 'active').length;
  const breachList = tickets.filter((row) => row.breach);
  const breachRatio = total ? Math.round((breachList.length / total) * 1000) / 10 : 0;
  const closedInSla = tickets.filter((row) => row.within_sla).length;
  const slaMetRate = total ? Math.round((closedInSla / total) * 1000) / 10 : null;
  let grade = 'green';
  if (breachRatio > 10) grade = 'red';
  else if (breachRatio > 0) grade = 'yellow';
  const byDept = new Map();
  for (const row of tickets) {
    const current = byDept.get(row.dept) || { dept: row.dept, total: 0, breach: 0, escalation_missing: 0 };
    current.total += 1;
    if (row.breach) current.breach += 1;
    if (row.escalation_missing) current.escalation_missing += 1;
    byDept.set(row.dept, current);
  }
  const actions = [];
  if (breachList.length) actions.push(`${breachList.length} 个工单超时：按升级路径推动，超时未升级的当天补升级`);
  const missingEscalation = tickets.filter((row) => row.escalation_missing);
  if (missingEscalation.length) actions.push(`${missingEscalation.length} 个工单超时未升级：核对升级规则是否写入流转表`);
  const nearList = tickets.filter((row) => row.near_deadline);
  if (nearList.length) actions.push(`${nearList.length} 个工单临期（>80% SLA）：优先调度处理，必要时增援`);
  if (grade === 'green' && activeCount) actions.push('无超时工单：保持日清节奏，关注临期工单');
  if (grade === 'green' && !activeCount) actions.push('无进行中工单：复盘 SLA 口径与回访清单');
  return {
    tickets,
    total,
    active_count: activeCount,
    breach_count: breachList.length,
    breach_ratio: breachRatio,
    sla_met_rate: slaMetRate,
    escalation_missing_count: tickets.filter((row) => row.escalation_missing).length,
    by_dept: [...byDept.values()],
    grade,
    actions,
    notes: [
      '超时占比阈值（>10 红、>0 黄）为启发式自查口径，不是企业微信官方标准。',
      '超时 = 未完成且耗时超过时限；临期 = 耗时超过 80% 时限；达标率 = 时限内完成 ÷ 全部。',
      '赔付与特殊处理由售后负责人确认，本工具不自动改派工单。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 工单 SLA 检查');
  lines.push('');
  lines.push(`> 超时 ${result.breach_count}/${result.total}（占比 ${result.breach_ratio}%，${result.grade}）；SLA 达标率 ${result.sla_met_rate ?? '—'}%。`);
  lines.push('');
  lines.push('| 工单 | 部门 | 状态 | 耗时 | 时限 | 升级 | 提示 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const row of result.tickets) {
    lines.push(
      `| ${row.ticket_id} | ${row.dept} | ${row.status_label} | ${row.age_hours} | ${row.sla_hours} | ${row.escalated} | ${row.warns.join('；') || '—'} |`,
    );
  }
  if (result.by_dept.length > 1) {
    lines.push('');
    lines.push('### 部门汇总');
    lines.push('| 部门 | 工单数 | 超时 | 超时未升级 |');
    lines.push('| --- | --- | --- | --- |');
    for (const dept of result.by_dept) {
      lines.push(`| ${dept.dept} | ${dept.total} | ${dept.breach} | ${dept.escalation_missing} |`);
    }
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 流转动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：赔付与特殊处理由售后负责人确认；本工具不自动改派或关闭工单。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseTicketJson(trimmed);
  return parseTicketCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/ticket-sla.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: ticket_id, dept, status, age_hours, sla_hours, escalated',
      '状态: 处理中/待响应/已完成（open/closed 别名均可）',
      '阈值: 超时占比 >10 红 / >0 黄 / 0 绿；超时 = 未完成且耗时超过时限',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供工单台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeTicket(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[ticket-sla] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
