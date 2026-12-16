#!/usr/bin/env node
// 企微标签体系审计确定性计算：只做台账统计与阈值分级，不做主观判断。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['tag', 'group', 'contacts', 'last_used_days'];

export const DEFAULT_GROUPS = Object.freeze(['来源', '意向', '生命周期', '价值']);

export const BENCHMARKS = Object.freeze({
  unusedRatio: 0.2,
  staleRatio: 0.2,
  ungroupedRatio: 0.3,
  staleDays: 90,
});

const ACTIONS = Object.freeze({
  duplicate: ['合并同名标签：保留一个主标签，其余下线并迁移已打客户'],
  unused: ['未使用标签：下线或合并进相近标签，同步更新打标规则'],
  stale: ['久未使用标签：检查规则是否失效，重新挂到当前承接或群发流程'],
  ungrouped: ['未分组标签：归入来源/意向/生命周期/价值四组之一，或明确废弃'],
  heavy: ['体系过重：优先保留打标成本低、群发与分层会用到的标签'],
});

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function normalizeTag(value) {
  return String(value || '').trim().toLowerCase().replace(/\s+/g, '');
}

export function parseTagsCsv(text) {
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
    const tag = String(row.tag || '').slice(0, 40).trim();
    if (!tag) throw new Error(`第 ${i + 1} 行 tag 为空`);
    const group = String(row.group || '').slice(0, 20).trim();
    const contacts = Number(row.contacts);
    if (!isNonNegativeInt(contacts)) throw new Error(`第 ${i + 1} 行 contacts 不是非负整数`);
    const lastUsedDays = Number(row.last_used_days);
    if (!isNonNegativeInt(lastUsedDays)) throw new Error(`第 ${i + 1} 行 last_used_days 不是非负整数`);
    rows.push({ tag, group, contacts, last_used_days: lastUsedDays });
  }
  return rows;
}

export function parseTagsJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    const tag = String(item.tag || '').slice(0, 40).trim();
    if (!tag) throw new Error(`第 ${index + 1} 条 tag 为空`);
    const group = String(item.group || '').slice(0, 20).trim();
    const contacts = Number(item.contacts);
    if (!isNonNegativeInt(contacts)) throw new Error(`第 ${index + 1} 条 contacts 不是非负整数`);
    const lastUsedDays = Number(item.last_used_days);
    if (!isNonNegativeInt(lastUsedDays)) throw new Error(`第 ${index + 1} 条 last_used_days 不是非负整数`);
    return { tag, group, contacts, last_used_days: lastUsedDays };
  });
}

export function auditTags(rows, bench = BENCHMARKS) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');

  const seen = new Map();
  const duplicateTags = new Set();
  for (const row of rows) {
    const key = normalizeTag(row.tag);
    if (seen.has(key)) duplicateTags.add(row.tag);
    else seen.set(key, row.tag);
  }

  const issues = [];
  const stats = { unused: 0, stale: 0, ungrouped: 0 };
  const tags = rows.map((row) => {
    const rowIssues = [];
    if (duplicateTags.has(row.tag)) rowIssues.push('duplicate');
    if (row.contacts === 0) {
      rowIssues.push('unused');
      stats.unused += 1;
    }
    if (row.last_used_days > bench.staleDays) {
      rowIssues.push('stale');
      stats.stale += 1;
    }
    if (!row.group) {
      rowIssues.push('ungrouped');
      stats.ungrouped += 1;
    }
    for (const issue of rowIssues) {
      issues.push({ tag: row.tag, issue, label: ISSUE_LABELS[issue] });
    }
    return { ...row, issues: rowIssues };
  });

  const total = rows.length;
  const ratios = {
    unused: stats.unused / total,
    stale: stats.stale / total,
    ungrouped: stats.ungrouped / total,
  };
  let grade = 'green';
  if (duplicateTags.size > 0 || ratios.ungrouped >= bench.ungroupedRatio) grade = 'red';
  else if (ratios.unused >= bench.unusedRatio || ratios.stale >= bench.staleRatio) grade = 'yellow';

  const groupMap = new Map();
  for (const row of rows) {
    const key = row.group || '（未分组）';
    const current = groupMap.get(key) || { group: key, tags: 0, tagged: 0 };
    current.tags += 1;
    if (row.contacts > 0) current.tagged += 1;
    groupMap.set(key, current);
  }
  const groups = [...groupMap.values()].map((entry) => ({
    ...entry,
    coverage: Math.round((entry.tagged / entry.tags) * 1000) / 10,
  }));

  const actions = [];
  if (duplicateTags.size) actions.push(...ACTIONS.duplicate);
  if (ratios.unused >= bench.unusedRatio) actions.push(...ACTIONS.unused);
  if (ratios.stale >= bench.staleRatio) actions.push(...ACTIONS.stale);
  if (ratios.ungrouped >= bench.ungroupedRatio) actions.push(...ACTIONS.ungrouped);
  if (total > 200) actions.push(...ACTIONS.heavy);

  return {
    total,
    grade,
    ratios: {
      unused: Math.round(ratios.unused * 1000) / 10,
      stale: Math.round(ratios.stale * 1000) / 10,
      ungrouped: Math.round(ratios.ungrouped * 1000) / 10,
    },
    duplicate_count: duplicateTags.size,
    issues,
    groups,
    actions: [...new Set(actions)],
    notes: [
      '数据来自企业微信管理后台标签统计或手工台账；阈值为启发式自查口径，不是企业微信官方标准。',
      '评级：存在重复标签或未分组占比 ≥30% 为 red；未使用或久未使用占比 ≥20% 为 yellow；其余为 green。',
      '标签体系建议控制在 20–60 个；单客标签 3 个以内。',
    ],
  };
}

export const ISSUE_LABELS = Object.freeze({
  duplicate: '重复标签',
  unused: '未使用（0 客户打标）',
  stale: `久未使用（超过 ${BENCHMARKS.staleDays} 天）`,
  ungrouped: '未分组',
});

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 企微客户标签体系审计报告');
  lines.push('');
  lines.push('> 数据来自管理后台统计或手工台账；阈值为启发式自查，不是平台官方标准。');
  lines.push('');
  lines.push(`总体：${result.total} 个标签，评级 ${result.grade}；重复 ${result.duplicate_count} 个，未使用 ${result.ratios.unused}%，久未使用 ${result.ratios.stale}%，未分组 ${result.ratios.ungrouped}%。`);
  lines.push('');
  lines.push('| 分组 | 标签数 | 有打标 | 覆盖率 |');
  lines.push('| --- | --- | --- | --- |');
  for (const entry of result.groups) {
    lines.push(`| ${entry.group} | ${entry.tags} | ${entry.tagged} | ${entry.coverage}% |`);
  }
  if (result.issues.length) {
    lines.push('');
    lines.push('| 问题标签 | 问题 |');
    lines.push('| --- | --- |');
    for (const issue of result.issues) {
      lines.push(`| ${issue.tag} | ${issue.label} |`);
    }
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 治理动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：只使用后台统计与台账字段，不读取客户会话内容；不使用自动打标外挂，标签同步以企业微信官方能力为准。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseTagsJson(trimmed);
  return parseTagsCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/tag-audit.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: tag, group, contacts, last_used_days',
      '评级: 重复标签或未分组 ≥30% 红；未使用或久未使用(>90天) ≥20% 黄；其余绿。',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供标签台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = auditTags(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[tag-audit] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
