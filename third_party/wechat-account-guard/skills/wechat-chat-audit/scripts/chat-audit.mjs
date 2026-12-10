#!/usr/bin/env node
// 会话质检评分：只做字段校验、扣分、分级与风险标签，不读取聊天内容。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['conversation_code', 'first_response_minutes', 'avg_reply_minutes', 'promise_count', 'off_platform_count', 'privacy_leak_count', 'complaint_count'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;

export function scoreOf(entry) {
  let score = 100;
  if (entry.first_response_minutes > 30) score -= 10;
  if (entry.first_response_minutes > 120) score -= 15;
  if (entry.avg_reply_minutes > 60) score -= 10;
  score -= entry.promise_count * 8;
  score -= entry.off_platform_count * 12;
  score -= entry.privacy_leak_count * 20;
  score -= entry.complaint_count * 10;
  return Math.max(0, score);
}

export function gradeOf(score) {
  if (score >= 85) return 'A';
  if (score >= 70) return 'B';
  if (score >= 55) return 'C';
  return 'D';
}

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.privacy_leak_count >= 1) risks.push('隐私泄露');
  if (entry.off_platform_count >= 1) risks.push('站外交易');
  if (entry.promise_count >= 2) risks.push('虚假承诺');
  if (entry.complaint_count >= 2) risks.push('投诉预警');
  if (entry.first_response_minutes > 240) risks.push('严重响应超时');
  return risks;
}

export function actionsFor(entry, risks) {
  const actions = [];
  if (risks.includes('隐私泄露')) actions.push('立即停止相关会话，删除敏感信息并按隐私制度上报');
  if (risks.includes('站外交易')) actions.push('冻结相关订单，财务核对收款渠道，负责人复核');
  if (risks.includes('虚假承诺')) actions.push('纠正话术，更新禁用承诺清单，安排一次陪练');
  if (risks.includes('投诉预警')) actions.push('复盘投诉原因，安排负责人回访并记录闭环');
  if (entry.first_response_minutes > 30) actions.push('调整排班与首响 SOP，目标首次响应 ≤30 分钟');
  if (entry.avg_reply_minutes > 60) actions.push('设置快捷回复与超时提醒，目标平均回复 ≤60 分钟');
  if (!actions.length) actions.push('保持当前抽检频率，月度复核一次');
  return actions;
}

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 conversation_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 conversation_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 conversation_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const code = normalizeCode(row.conversation_code, index);
  const numeric = {};
  for (const col of ['first_response_minutes', 'avg_reply_minutes', 'promise_count', 'off_platform_count', 'privacy_leak_count', 'complaint_count']) {
    const value = Number(row[col]);
    if (!isNonNegativeInt(value)) throw new Error(`第 ${index} 行 ${col} 不是非负整数`);
    numeric[col] = value;
  }
  for (const col of ['first_response_minutes', 'avg_reply_minutes']) {
    if (numeric[col] > 10080) throw new Error(`第 ${index} 行 ${col} 超出 0–10080`);
  }
  for (const col of ['promise_count', 'off_platform_count', 'privacy_leak_count', 'complaint_count']) {
    if (numeric[col] > 100) throw new Error(`第 ${index} 行 ${col} 超出 0–100`);
  }
  return { conversation_code: code, ...numeric };
}

export function parseAuditCsv(text) {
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
    rows.push(parseRow(row, i + 1));
  }
  return rows;
}

export function parseAuditJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    return parseRow(item, index + 1);
  });
}

export function analyzeAudit(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const conversations = rows.map((entry) => {
    const score = scoreOf(entry);
    const grade = gradeOf(score);
    const risks = riskTypesOf(entry);
    return {
      ...entry,
      score,
      grade,
      risks,
      status: risks.length || score < 55 ? 'risk' : score < 85 ? 'watch' : 'pass',
      actions: actionsFor(entry, risks),
    };
  });
  const gradeCounts = { A: 0, B: 0, C: 0, D: 0 };
  for (const entry of conversations) gradeCounts[entry.grade] += 1;
  const avgScore = Math.round((conversations.reduce((sum, entry) => sum + entry.score, 0) / conversations.length) * 10) / 10;
  return {
    conversations,
    summary: {
      total: conversations.length,
      avg_score: avgScore,
      grades: gradeCounts,
      risk_count: conversations.filter((entry) => entry.status === 'risk').length,
    },
    notes: [
      '评分是启发式自查口径，不是平台官方标准。',
      '只使用人工填写的结构化指标，不读取、不导出聊天原文。',
      '会话代号必须是字母+数字的自定义代号，禁止手机号/QQ号/真实微信号。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微会话质检报告');
  lines.push('');
  lines.push('> 评分是启发式自查口径，不是平台官方标准；不读取聊天原文。');
  lines.push('');
  lines.push('| 会话代号 | 首响(分) | 平均回复(分) | 承诺 | 站外 | 隐私 | 投诉 | 总分 | 分级 | 风险 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.conversations) {
    lines.push(`| ${entry.conversation_code} | ${entry.first_response_minutes} | ${entry.avg_reply_minutes} | ${entry.promise_count} | ${entry.off_platform_count} | ${entry.privacy_leak_count} | ${entry.complaint_count} | ${entry.score} | ${entry.grade} | ${entry.risks.join(' / ') || '—'} |`);
  }
  lines.push('');
  lines.push(`汇总：${result.summary.total} 个会话，平均分 ${result.summary.avg_score}，A ${result.summary.grades.A} / B ${result.summary.grades.B} / C ${result.summary.grades.C} / D ${result.summary.grades.D}，风险会话 ${result.summary.risk_count}。`);
  for (const entry of result.conversations.filter((item) => item.status === 'risk' || item.grade === 'D')) {
    lines.push('');
    lines.push(`### ${entry.conversation_code}（${entry.grade} / ${entry.risks.join('、') || '高风险'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不读取、不导出聊天原文；质检结果只用于自查与整改，不替代企业合规或法律意见。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseAuditJson(trimmed);
  return parseAuditCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/chat-audit.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: conversation_code, first_response_minutes, avg_reply_minutes, promise_count, off_platform_count, privacy_leak_count, complaint_count',
      '评分: 基础 100；首响 >30 -10、>120 再 -15；平均回复 >60 -10；承诺 -8/次；站外 -12/次；隐私 -20/次；投诉 -10/次',
      '分级: A ≥85 / B 70–84 / C 55–69 / D <55',
      '红线: 隐私 ≥1、站外 ≥1、承诺 ≥2、投诉 ≥2、首响 >240',
      '只做确定性评分，不读取聊天原文，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供质检 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeAudit(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[chat-audit] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
