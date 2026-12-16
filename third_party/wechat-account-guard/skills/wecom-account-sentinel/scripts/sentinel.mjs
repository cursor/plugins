#!/usr/bin/env node
// 企微账号健康巡检确定性计算：只做台账算术与阈值分级，不做主观判断。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['member', 'customers', 'idle_days', 'risk_hits', 'unassigned'];

export const PENALTIES = Object.freeze({
  idleDaysBase: 7,
  idlePerDay: 2,
  idleCap: 40,
  riskPerHit: 15,
  riskCap: 30,
  emptyAccount: 10,
  unassignedPerAccount: 1,
  unassignedCap: 20,
});

export const FACTOR_LABELS = Object.freeze({
  idle: '长时间未活跃',
  risk: '近 30 天有平台或违规提示记录',
  empty: '名下客户数为 0（未分配或未开始承接）',
  unassigned: '有待分配/待继承客户',
});

const ACTIONS = Object.freeze({
  idle: [
    '核对成员在职与休假状态，确认是人员问题还是设备问题',
    '长期不活跃成员先收口新客分配，存量客户安排交接',
  ],
  risk: [
    '复核提示对应的沟通话术与内容合规，必要时暂停新增客户',
    '按企业内部流程整改；提示口径以企业微信官方后台为准，不承诺恢复时间',
  ],
  empty: [
    '检查是否遗漏分配或新成员尚未开始承接',
    '新成员先配置欢迎语与快捷回复，再放首批客户',
  ],
  unassigned: [
    '用官方「离职继承」或管理后台重新分配流程把客户落到接替成员',
    '分配完成后复核欢迎语与来源标签，避免二次流失',
  ],
});

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

export function parseRosterCsv(text) {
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
    const member = String(row.member || '').slice(0, 40).trim();
    if (!member) throw new Error(`第 ${i + 1} 行 member 为空`);
    const numeric = {};
    for (const col of REQUIRED_COLUMNS.slice(1)) {
      const value = Number(row[col]);
      if (!isNonNegativeInt(value)) throw new Error(`第 ${i + 1} 行 ${col} 不是非负整数`);
      numeric[col] = value;
    }
    rows.push({ member, ...numeric });
  }
  return rows;
}

export function parseRosterJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    const member = String(item.member || '').slice(0, 40).trim();
    if (!member) throw new Error(`第 ${index + 1} 条 member 为空`);
    const numeric = {};
    for (const col of REQUIRED_COLUMNS.slice(1)) {
      const value = Number(item[col]);
      if (!isNonNegativeInt(value)) throw new Error(`第 ${index + 1} 条 ${col} 不是非负整数`);
      numeric[col] = value;
    }
    return { member, ...numeric };
  });
}

export function gradeOf(score) {
  if (score >= 85) return 'green';
  if (score >= 60) return 'yellow';
  return 'red';
}

export function factorsOf(row, penalties = PENALTIES) {
  const factors = [];
  if (row.idle_days > penalties.idleDaysBase) {
    factors.push({
      key: 'idle',
      label: FACTOR_LABELS.idle,
      penalty: Math.min(penalties.idleCap, (row.idle_days - penalties.idleDaysBase) * penalties.idlePerDay),
    });
  }
  if (row.risk_hits > 0) {
    factors.push({
      key: 'risk',
      label: FACTOR_LABELS.risk,
      penalty: Math.min(penalties.riskCap, row.risk_hits * penalties.riskPerHit),
    });
  }
  if (row.customers === 0) {
    factors.push({ key: 'empty', label: FACTOR_LABELS.empty, penalty: penalties.emptyAccount });
  }
  if (row.unassigned > 0) {
    factors.push({
      key: 'unassigned',
      label: FACTOR_LABELS.unassigned,
      penalty: Math.min(penalties.unassignedCap, row.unassigned * penalties.unassignedPerAccount),
    });
  }
  return factors;
}

export function scoreOf(row) {
  const factors = factorsOf(row);
  const penalty = factors.reduce((sum, factor) => sum + factor.penalty, 0);
  return Math.max(0, 100 - penalty);
}

export function auditRoster(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const members = rows.map((row) => {
    const factors = factorsOf(row);
    const score = scoreOf(row);
    const actions = factors.flatMap((factor) => ACTIONS[factor.key] || []);
    return {
      ...row,
      score,
      grade: gradeOf(score),
      factors,
      actions: [...new Set(actions)],
    };
  });
  const redMembers = members.filter((entry) => entry.grade === 'red').sort((a, b) => a.score - b.score);
  const summary = {
    members: members.length,
    green: members.filter((entry) => entry.grade === 'green').length,
    yellow: members.filter((entry) => entry.grade === 'yellow').length,
    red: redMembers.length,
    unassigned_total: members.reduce((sum, entry) => sum + entry.unassigned, 0),
    average_score: Math.round((members.reduce((sum, entry) => sum + entry.score, 0) / members.length) * 10) / 10,
  };
  return {
    members,
    red_members: redMembers,
    summary,
    notes: [
      '数据来自企业微信管理后台导出或手工台账；阈值为启发式自查口径，不是企业微信官方标准。',
      '评分只看后台可见统计与台账字段，不读取聊天内容；提示记录以官方后台为准。',
      '得分 100–85 为 green，60–84 为 yellow，60 以下为 red。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 企微账号健康巡检报告');
  lines.push('');
  lines.push('> 数据来自管理后台导出或手工台账；阈值为启发式自查，不是平台官方标准。');
  lines.push('');
  lines.push('| 成员 | 客户数 | 未活跃天数 | 提示数 | 待分配 | 得分 | 总体 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.members) {
    lines.push(
      `| ${entry.member} | ${entry.customers} | ${entry.idle_days} | ${entry.risk_hits} | ${entry.unassigned} | ${entry.score} | ${entry.grade} |`,
    );
  }
  const summary = result.summary;
  lines.push('');
  lines.push(
    `汇总：${summary.members} 名成员（绿 ${summary.green} / 黄 ${summary.yellow} / 红 ${summary.red}），平均分 ${summary.average_score}，待分配客户合计 ${summary.unassigned_total}。`,
  );
  for (const entry of [...result.red_members, ...result.members.filter((m) => m.grade === 'yellow')]) {
    if (!entry.actions.length) continue;
    lines.push('');
    lines.push(`### 优先处置：${entry.member}（${entry.score} 分）`);
    for (const factor of entry.factors) lines.push(`- 风险因子：${factor.label}（-${factor.penalty}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：巡检只看后台统计与台账，不读取聊天内容；不绕过企业管理员管控，处置不替代企业内部与官方流程。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseRosterJson(trimmed);
  return parseRosterCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/sentinel.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: member, customers, idle_days, risk_hits, unassigned',
      '评分: 100 分起扣——超过 7 天未活跃每天 -2（上限 40）；提示记录每条 -15（上限 30）；',
      '      客户数为 0 -10；待分配客户每个 -1（上限 20）。≥85 绿 / ≥60 黄 / <60 红。',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供巡检台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = auditRoster(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[sentinel] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
