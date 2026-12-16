#!/usr/bin/env node
// 社群活跃诊断确定性计算：活跃 30 + 消息密度 25 + 管理员占比 20 + 广告占比 15 + 退群率 10。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['group_id', 'members', 'active_7d', 'msgs_7d', 'admin_msgs_7d', 'ad_msgs_7d', 'exits_7d'];

const GROUP_ID_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

export function parseGroupsCsv(text) {
  const lines = String(text).replace(/^\uFEFF/, '').split(/\r?\n/).filter((line) => line.trim());
  if (lines.length < 2) throw new Error('CSV 至少需要表头和一行数据');
  const header = lines[0].split(',').map((cell) => cell.trim().toLowerCase());
  const missing = REQUIRED_COLUMNS.filter((col) => !header.includes(col));
  if (missing.length) throw new Error(`缺少必填列：${missing.join(', ')}`);
  const rows = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cells = lines[i].split(',').map((cell) => cell.trim());
    const raw = {};
    header.forEach((col, idx) => {
      raw[col] = cells[idx] === undefined ? '' : cells[idx];
    });
    rows.push(normalizeRow(raw, i + 1));
  }
  return rows;
}

export function parseGroupsJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map((item, index) => normalizeRow(item, index + 1));
}

function normalizeRow(raw, lineNo) {
  if (!raw || typeof raw !== 'object') throw new Error(`第 ${lineNo} 行不是对象`);
  const groupId = String(raw.group_id || '').trim().toLowerCase();
  if (!GROUP_ID_RE.test(groupId)) {
    throw new Error(`第 ${lineNo} 行 group_id 不合法：只能用小写字母、数字、下划线、短横线（必须含字母，不要用群名称）`);
  }
  const members = Number(raw.members);
  if (!isNonNegativeInt(members) || members < 1) throw new Error(`第 ${lineNo} 行 members 必须是正整数`);
  const active = Number(raw.active_7d);
  if (!isNonNegativeInt(active) || active > members) {
    throw new Error(`第 ${lineNo} 行 active_7d 必须是 0–members 的整数`);
  }
  const ints = {};
  for (const col of ['msgs_7d', 'admin_msgs_7d', 'ad_msgs_7d', 'exits_7d']) {
    const value = Number(raw[col]);
    if (!isNonNegativeInt(value)) throw new Error(`第 ${lineNo} 行 ${col} 不是非负整数`);
    ints[col] = value;
  }
  if (ints.admin_msgs_7d > ints.msgs_7d) throw new Error(`第 ${lineNo} 行 admin_msgs_7d 不能大于 msgs_7d`);
  if (ints.ad_msgs_7d > ints.msgs_7d) throw new Error(`第 ${lineNo} 行 ad_msgs_7d 不能大于 msgs_7d`);
  return { group_id: groupId, members, active_7d: active, ...ints };
}

function pct(part, total) {
  return total > 0 ? (part / total) * 100 : 0;
}

export function scoreDimensions(group) {
  const activeRate = pct(group.active_7d, group.members);
  const msgPerMember = group.members > 0 ? group.msgs_7d / group.members : 0;
  const adminRatio = pct(group.admin_msgs_7d, group.msgs_7d);
  const adRatio = pct(group.ad_msgs_7d, group.msgs_7d);
  const exitRate = pct(group.exits_7d, group.members);

  let activeScore = 0;
  if (activeRate >= 30) activeScore = 30;
  else if (activeRate >= 20) activeScore = 24;
  else if (activeRate >= 10) activeScore = 15;
  else if (activeRate >= 5) activeScore = 8;

  let msgScore = 0;
  if (msgPerMember >= 2) msgScore = 25;
  else if (msgPerMember >= 1) msgScore = 20;
  else if (msgPerMember >= 0.5) msgScore = 12;
  else if (msgPerMember >= 0.2) msgScore = 6;

  // 管理员占比理想区间 10–40%：过低缺少引导，过高变成单口相声。
  let adminScore = 0;
  if (adminRatio >= 10 && adminRatio <= 40) adminScore = 20;
  else if ((adminRatio >= 5 && adminRatio < 10) || (adminRatio > 40 && adminRatio <= 60)) adminScore = 12;
  else if (adminRatio > 60 && adminRatio <= 80) adminScore = 4;

  let adScore = 0;
  if (adRatio <= 2) adScore = 15;
  else if (adRatio <= 5) adScore = 10;
  else if (adRatio <= 10) adScore = 4;

  let exitScore = 0;
  if (exitRate <= 1) exitScore = 10;
  else if (exitRate <= 3) exitScore = 6;
  else if (exitRate <= 5) exitScore = 3;

  return {
    active_rate: round1(activeRate),
    msg_per_member: round1(msgPerMember),
    admin_ratio: round1(adminRatio),
    ad_ratio: round1(adRatio),
    exit_rate: round1(exitRate),
    scores: { active: activeScore, msg: msgScore, admin: adminScore, ad: adScore, exit: exitScore },
  };
}

function round1(value) {
  return Math.round(value * 10) / 10;
}

function gradeOf(score) {
  if (score >= 85) return 'A';
  if (score >= 70) return 'B';
  if (score >= 55) return 'C';
  return 'D';
}

export function diagnoseGroup(group) {
  const metrics = scoreDimensions(group);
  const score = metrics.scores.active + metrics.scores.msg + metrics.scores.admin + metrics.scores.ad + metrics.scores.exit;
  const grade = gradeOf(score);
  const flags = [];
  if (metrics.active_rate < 5) flags.push('silent');
  if (metrics.ad_ratio > 10) flags.push('ad_heavy');
  if (metrics.admin_ratio > 80) flags.push('admin_dominant');
  if (metrics.admin_ratio < 5 && group.msgs_7d > 0) flags.push('admin_absent');
  if (metrics.exit_rate > 5) flags.push('exit_high');

  const actions = [];
  if (flags.includes('silent')) actions.push('群已接近沉寂：先做一次低门槛互动（投票/接龙/答疑），两周无改善考虑合并或解散');
  if (flags.includes('ad_heavy')) actions.push('广告占比过高：明确群规并清理广告，设置入群欢迎语强调主题');
  if (flags.includes('admin_dominant')) actions.push('管理员单口相声：减少通知式刷屏，改为提问、征集和点名互动');
  if (flags.includes('admin_absent')) actions.push('管理员缺位：固定每天 2 次引导发言，设置真人气氛组');
  if (flags.includes('exit_high')) actions.push('退群率偏高：排查打扰频率与内容相关性，降低推送密度');
  if (!actions.length) actions.push('状态良好：保持固定栏目与真人互动，按周复盘');
  if (grade === 'D' && !flags.includes('silent')) actions.push('综合分偏低：优先修复最低分维度，不要靠拉新人硬撑');

  return {
    ...group,
    score,
    grade,
    metrics,
    flags,
    actions,
  };
}

export function analyzeGroups(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的社群数据');
  const groups = rows.map(diagnoseGroup).sort((a, b) => b.score - a.score);
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  for (const group of groups) counts[group.grade] += 1;
  const totalMembers = groups.reduce((sum, group) => sum + group.members, 0);
  const avgScore = round1(groups.reduce((sum, group) => sum + group.score, 0) / groups.length);
  const actions = [];
  if (counts.D > 0) actions.push(`先处理 ${counts.D} 个 D 级群：按短板动作逐群修复，两周无改善考虑合并或解散`);
  if (counts.A + counts.B > 0) actions.push('A/B 级群优先投入内容与活动资源，复制它们的栏目与话术');
  actions.push('每日记录社群日报，每周复盘活跃分与退群率');
  return {
    groups,
    summary: {
      total: groups.length,
      counts,
      total_members: totalMembers,
      avg_score: avgScore,
    },
    actions,
    rules: [
      '活跃分 = 活跃率 30 + 消息密度 25 + 管理员占比 20 + 广告占比 15 + 退群率 10，满分 100。',
      '分级：A ≥85，B 70–84，C 55–69，D <55。',
      '本评分为启发式自查，不是平台官方结论。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 社群活跃诊断');
  lines.push('');
  lines.push('> 评分为启发式自查，不是平台官方结论。');
  lines.push('');
  lines.push('| 群 | 人数 | 活跃率% | 人均消息 | 管理员占比% | 广告占比% | 退群率% | 分数 | 分级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const group of result.groups) {
    const m = group.metrics;
    lines.push(
      `| ${group.group_id} | ${group.members} | ${m.active_rate} | ${m.msg_per_member} | ${m.admin_ratio} | ${m.ad_ratio} | ${m.exit_rate} | ${group.score} | ${group.grade} |`,
    );
  }
  lines.push('');
  lines.push(`合计 ${result.summary.total} 个群、${result.summary.total_members} 人：A ${result.summary.counts.A} / B ${result.summary.counts.B} / C ${result.summary.counts.C} / D ${result.summary.counts.D}；平均分 ${result.summary.avg_score}。`);
  lines.push('');
  lines.push('### 动作建议');
  for (const group of result.groups) {
    lines.push(`- **${group.group_id}**（${group.grade}）：${group.actions.join('；')}`);
  }
  lines.push('');
  lines.push('边界：不提供批量拉群、群控或自动聊天工具；群内互动由真人完成。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseGroupsJson(trimmed);
  return parseGroupsCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/group-diagnose.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: group_id, members, active_7d, msgs_7d, admin_msgs_7d, ad_msgs_7d, exits_7d',
      'group_id 只允许小写字母、数字、下划线、短横线（不要用群名称）。',
      '活跃分 = 活跃率 30 + 消息密度 25 + 管理员占比 20 + 广告占比 15 + 退群率 10；A ≥85，B 70–84，C 55–69，D <55。',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供社群 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeGroups(rows);
    if (flags['out']) fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[group-diagnose] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
