#!/usr/bin/env node
// 号池健康确定性计算：在线 30 + 积压 25 + 加人压力 20 + 预警 25。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['account_id', 'online_hours', 'unread', 'friends_added_7d', 'warnings_7d', 'last_login_hours'];

// 必须含小写字母，避免纯数字手机号/QQ号混入。
const ACCOUNT_ID_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function isNonNegativeNumber(value) {
  return Number.isFinite(value) && value >= 0;
}

export function parsePoolCsv(text) {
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

export function parsePoolJson(text) {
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
  const accountId = String(raw.account_id || '').trim().toLowerCase();
  if (!ACCOUNT_ID_RE.test(accountId)) {
    throw new Error(`第 ${lineNo} 行 account_id 不合法：只能用小写字母、数字、下划线、短横线（不要用微信号或手机号）`);
  }
  const onlineHours = Number(raw.online_hours);
  if (!isNonNegativeNumber(onlineHours) || onlineHours > 24) {
    throw new Error(`第 ${lineNo} 行 online_hours 必须是 0–24 的数字`);
  }
  const lastLoginHours = Number(raw.last_login_hours);
  if (!isNonNegativeNumber(lastLoginHours)) {
    throw new Error(`第 ${lineNo} 行 last_login_hours 必须是非负数字`);
  }
  const ints = {};
  for (const col of ['unread', 'friends_added_7d', 'warnings_7d']) {
    const value = Number(raw[col]);
    if (!isNonNegativeInt(value)) throw new Error(`第 ${lineNo} 行 ${col} 不是非负整数`);
    ints[col] = value;
  }
  return { account_id: accountId, online_hours: onlineHours, last_login_hours: lastLoginHours, ...ints };
}

function scoreOnline(onlineHours) {
  return Math.round((onlineHours / 24) * 30 * 10) / 10;
}

function scoreBacklog(unread) {
  if (unread <= 20) return 25;
  if (unread <= 50) return 15;
  if (unread <= 100) return 8;
  return 0;
}

function scoreAdds(friendsAdded7d) {
  if (friendsAdded7d <= 100) return 20;
  if (friendsAdded7d <= 200) return 12;
  if (friendsAdded7d <= 300) return 6;
  return 0;
}

function scoreWarnings(warnings7d) {
  if (warnings7d === 0) return 25;
  if (warnings7d === 1) return 15;
  if (warnings7d === 2) return 5;
  return 0;
}

export function scoreDimensions(row) {
  return {
    online: scoreOnline(row.online_hours),
    backlog: scoreBacklog(row.unread),
    adds: scoreAdds(row.friends_added_7d),
    warnings: scoreWarnings(row.warnings_7d),
  };
}

function gradeOf(score) {
  if (score >= 85) return 'A';
  if (score >= 70) return 'B';
  if (score >= 55) return 'C';
  return 'D';
}

function loadAdvice(grade) {
  if (grade === 'A') return '可承接新流量（优先级 1）';
  if (grade === 'B') return '正常承接（优先级 2）';
  if (grade === 'C') return '控制新增，观察（优先级 3）';
  return '暂停承接新流量，先处置';
}

export function diagnoseAccount(row) {
  const dims = scoreDimensions(row);
  const rawScore = dims.online + dims.backlog + dims.adds + dims.warnings;
  const score = Math.round(rawScore);
  const flags = [];
  if (row.online_hours === 0) flags.push('offline');
  if (row.last_login_hours > 24) flags.push('offline_24h');
  if (row.warnings_7d >= 3) flags.push('warning_high');
  if (row.unread > 100) flags.push('backlog_heavy');
  if (row.friends_added_7d > 300) flags.push('add_pressure_high');

  let grade = gradeOf(score);
  if (flags.includes('offline_24h')) grade = 'D';

  const suggestions = [];
  if (flags.includes('offline_24h')) suggestions.push('超过 24 小时未登录：先确认设备与网络，必要时人工上线核对');
  if (row.unread > 50) suggestions.push('清未读积压：先处理 24 小时内新消息，再补历史');
  if (row.friends_added_7d > 200) suggestions.push('控制加人节奏，把新流量分流到健康账号');
  if (row.warnings_7d > 0) suggestions.push('复盘近期内容与话术，暂停高风险动作；预警以平台提示为准');
  if (row.online_hours < 8 && !flags.includes('offline_24h')) suggestions.push('在线时长偏低：核对值守排班或设备在线状态');
  if (!suggestions.length) suggestions.push('状态正常：保持每日巡检');

  return {
    ...row,
    score,
    dims,
    grade,
    flags,
    load_advice: loadAdvice(grade),
    suggestions,
  };
}

export function analyzePool(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的账号数据');
  const accounts = rows.map(diagnoseAccount).sort((a, b) => b.score - a.score);
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  for (const account of accounts) counts[account.grade] += 1;
  const totalUnread = accounts.reduce((sum, account) => sum + account.unread, 0);
  const avgScore = Math.round((accounts.reduce((sum, account) => sum + account.score, 0) / accounts.length) * 10) / 10;
  const actions = [];
  if (counts.D > 0) actions.push(`先处置 ${counts.D} 个 D 级账号：暂停承接、排查设备与预警，恢复后再接量`);
  actions.push('新流量分配顺序：A → B → C；D 级不接新流量');
  actions.push('每日巡检未读与预警；每周复盘一次分级变化');
  return {
    accounts,
    summary: {
      total: accounts.length,
      counts,
      total_unread: totalUnread,
      avg_score: avgScore,
    },
    actions,
    rules: [
      '健康分 = 在线 30 + 积压 25 + 加人压力 20 + 预警 25，满分 100。',
      '分级：A ≥85，B 70–84，C 55–69，D <55；超过 24 小时未登录直接判 D。',
      '本评分为启发式自查，不是平台官方风控结论。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微号池健康日报');
  lines.push('');
  lines.push('> 评分为启发式自查，不是平台官方风控结论。');
  lines.push('');
  lines.push('| 账号 | 在线(h) | 未读 | 7日加人 | 预警 | 分数 | 分级 | 处置 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const account of result.accounts) {
    lines.push(
      `| ${account.account_id} | ${account.online_hours} | ${account.unread} | ${account.friends_added_7d} | ${account.warnings_7d} | ${account.score} | ${account.grade} | ${account.load_advice} |`,
    );
  }
  lines.push('');
  lines.push(`合计 ${result.summary.total} 个号：A ${result.summary.counts.A} / B ${result.summary.counts.B} / C ${result.summary.counts.C} / D ${result.summary.counts.D}；未读合计 ${result.summary.total_unread}；平均分 ${result.summary.avg_score}。`);
  const urgent = result.accounts.filter((account) => account.suggestions.length);
  if (urgent.length) {
    lines.push('');
    lines.push('### 处置建议');
    for (const account of urgent) {
      lines.push(`- **${account.account_id}**（${account.grade}）：${account.suggestions.join('；')}`);
    }
  }
  lines.push('');
  lines.push('边界：不做群控、云控、自动聊天或账号买卖；所有账号操作由本人在合规环境完成。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parsePoolJson(trimmed);
  return parsePoolCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/pool-health.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: account_id, online_hours, unread, friends_added_7d, warnings_7d, last_login_hours',
      'account_id 只允许小写字母、数字、下划线、短横线（不要用微信号/手机号）。',
      '健康分 = 在线 30 + 积压 25 + 加人压力 20 + 预警 25；A ≥85，B 70–84，C 55–69，D <55。',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供号池 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzePool(rows);
    if (flags['out']) fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[pool-health] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
