#!/usr/bin/env node
// 企微客户群 SOP 完整度检查：只做四项完成度算术与阈值分级，不做主观运营评分。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['group_name', 'purpose', 'member_count', 'welcome_set', 'rules_set', 'content_per_week', 'conversion_action'];

export const BENCHMARKS = Object.freeze({ green: 85, yellow: 60 });

const ITEM_KEYS = ['welcome_set', 'rules_set', 'content_per_week', 'conversion_action'];

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function normalizeDone(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (['done', '完成', '已完成', 'yes', '有'].includes(value)) return 'done';
  if (['todo', '未完成', '待办', 'no', '缺', '未配置'].includes(value)) return 'todo';
  if (['unknown', '未知', '待确认'].includes(value)) return 'unknown';
  return value ? 'unknown' : 'missing';
}

function parseRow(item, index) {
  const groupName = String(item.group_name || '').slice(0, 60).trim();
  if (!groupName) throw new Error(`第 ${index + 1} 条 group_name 为空`);
  const memberCount = Number(item.member_count);
  if (!isNonNegativeInt(memberCount)) throw new Error(`第 ${index + 1} 条 member_count 不是非负整数`);
  const contentPerWeek = item.content_per_week === undefined || String(item.content_per_week).trim() === ''
    ? null
    : Number(item.content_per_week);
  if (contentPerWeek !== null && !isNonNegativeInt(contentPerWeek)) throw new Error(`第 ${index + 1} 条 content_per_week 不是非负整数`);
  const activityRaw = item.activity_rate === undefined ? '' : String(item.activity_rate).trim();
  const activityRate = activityRaw === '' ? null : Number(activityRaw);
  if (activityRate !== null && !Number.isFinite(activityRate)) throw new Error(`第 ${index + 1} 条 activity_rate 不是数字`);
  return {
    group_name: groupName,
    purpose: String(item.purpose || '').slice(0, 80).trim(),
    member_count: memberCount,
    welcome_set: normalizeDone(item.welcome_set),
    rules_set: normalizeDone(item.rules_set),
    content_per_week: contentPerWeek,
    conversion_action: String(item.conversion_action || '').slice(0, 120).trim(),
    activity_rate: activityRate,
  };
}

export function parseGroupCsv(text) {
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

export function parseGroupJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

export function analyzeGroup(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的群数据行');
  const groups = rows.map((row) => {
    const itemStatus = {
      welcome_set: row.welcome_set === 'done',
      rules_set: row.rules_set === 'done',
      content_per_week: row.content_per_week !== null && row.content_per_week >= 1,
      conversion_action: Boolean(row.conversion_action),
    };
    const doneCount = ITEM_KEYS.filter((key) => itemStatus[key]).length;
    const score = Math.round((doneCount / 4) * 1000) / 10;
    const warns = [];
    if (row.purpose.length < 4) warns.push('定位待明确（少于 4 字）');
    if (row.member_count >= 450) warns.push('接近 500 上限需分流');
    if (row.activity_rate !== null && row.activity_rate < 10) warns.push('活跃偏低');
    const gaps = [];
    if (!itemStatus.welcome_set) gaps.push('入群欢迎语未配置');
    if (!itemStatus.rules_set) gaps.push('群规未配置');
    if (!itemStatus.content_per_week) gaps.push('每周内容未排期');
    if (!itemStatus.conversion_action) gaps.push('转化动作缺失');
    return {
      ...row,
      done_count: doneCount,
      score,
      warns,
      gaps,
    };
  });
  const avgScore = Math.round((groups.reduce((sum, row) => sum + row.score, 0) / groups.length) * 10) / 10;
  let grade = 'red';
  if (avgScore >= BENCHMARKS.green) grade = 'green';
  else if (avgScore >= BENCHMARKS.yellow) grade = 'yellow';
  const actions = [];
  const noWelcome = groups.filter((row) => !row.done_count || row.gaps.includes('入群欢迎语未配置'));
  if (noWelcome.length) actions.push(`${noWelcome.length} 个群缺入群欢迎语：按群定位配欢迎语与群规，先补高价值群`);
  const noContent = groups.filter((row) => row.gaps.includes('每周内容未排期'));
  if (noContent.length) actions.push(`${noContent.length} 个群内容未排期：按周排「权益/干货/互动」三类内容，先跑 2 周最小版`);
  const noConvert = groups.filter((row) => row.gaps.includes('转化动作缺失'));
  if (noConvert.length) actions.push(`${noConvert.length} 个群缺转化动作：定固定转化日与低门槛动作（优惠券领取、直播预约）`);
  const needSplit = groups.filter((row) => row.member_count >= 450);
  if (needSplit.length) actions.push(`${needSplit.length} 个群接近上限：按官方人数上限前拆分，活跃度低的群先合并分流`);
  const lowActive = groups.filter((row) => row.activity_rate !== null && row.activity_rate < 10);
  if (lowActive.length) actions.push(`${lowActive.length} 个群活跃偏低：先查定位与内容供给，不盲目拉人`);
  if (grade === 'green') actions.push('群 SOP 完整：保持月度复盘活跃率与退群率');
  return {
    groups,
    avg_score: avgScore,
    grade,
    actions,
    notes: [
      '完整度与活跃阈值为启发式自查口径，不是企业微信官方标准。',
      '四项完成度：欢迎语、群规、每周内容 ≥1、转化动作非空；群定位少于 4 字记「定位待明确」。',
      '群规与营销内容由负责人确认，不承诺群活跃提升幅度。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 客户群 SOP 完整度诊断');
  lines.push('');
  lines.push(`> 平均完整度 ${result.avg_score}%（${result.grade}）；阈值 ≥85 绿、60–84 黄，为启发式口径。`);
  lines.push('');
  lines.push('| 群 | 定位 | 人数 | 完成度 | 警告 | 缺口 |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  for (const group of result.groups) {
    lines.push(
      `| ${group.group_name} | ${group.purpose || '—'} | ${group.member_count} | ${group.score}% | ${group.warns.join('；') || '—'} | ${group.gaps.join('；') || '—'} |`,
    );
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 落地动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：群规与营销内容由负责人确认；不提供批量拉群、群控或自动聊天工具。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseGroupJson(trimmed);
  return parseGroupCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/group-sop.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: group_name, purpose, member_count, welcome_set, rules_set, content_per_week, conversion_action；activity_rate 可选',
      '完成度: 欢迎语/群规 done + 每周内容 ≥1 + 转化动作非空，四项计分；阈值 ≥85 绿 / 60–84 黄 / <60 红',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供客户群台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeGroup(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[group-sop] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
