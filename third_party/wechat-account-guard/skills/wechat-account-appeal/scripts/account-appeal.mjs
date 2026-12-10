#!/usr/bin/env node
// 账号状态确定性分级：只做字段校验、规则分级与清单生成，不判断官方结果。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['account_code', 'symptom', 'days_limited', 'appeal_count', 'evidence_count', 'password_leak'];

export const SYMPTOMS = Object.freeze({
  login_limited: '限制登录',
  friend_limited: '加好友受限',
  message_limited: '消息发送受限',
  payment_limited: '支付功能受限',
  unknown: '未知提示',
});

export const GRADE_CHANNELS = Object.freeze({
  A: '微信安全中心自助自查',
  B: '微信安全中心 + 官方客服',
  C: '官方申诉入口 + 材料补充',
  D: '官方申诉 + 人工客服 + 安全整改',
});

const ACCOUNT_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function normalizeAccountCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 account_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 account_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!ACCOUNT_RE.test(code)) throw new Error(`第 ${index} 行 account_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const accountCode = normalizeAccountCode(row.account_code, index);
  const symptom = String(row.symptom || '').trim().toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(SYMPTOMS, symptom)) {
    throw new Error(`第 ${index} 行 symptom 不合法：${symptom || '空'}`);
  }
  const numeric = {};
  for (const col of ['days_limited', 'appeal_count', 'evidence_count', 'password_leak']) {
    const value = Number(row[col]);
    if (!isNonNegativeInt(value)) throw new Error(`第 ${index} 行 ${col} 不是非负整数`);
    numeric[col] = value;
  }
  if (numeric.days_limited > 3650) throw new Error(`第 ${index} 行 days_limited 超出 0–3650`);
  if (numeric.appeal_count > 20) throw new Error(`第 ${index} 行 appeal_count 超出 0–20`);
  if (numeric.evidence_count > 50) throw new Error(`第 ${index} 行 evidence_count 超出 0–50`);
  if (![0, 1].includes(numeric.password_leak)) throw new Error(`第 ${index} 行 password_leak 只能是 0 或 1`);
  return { account_code: accountCode, symptom, ...numeric };
}

export function parseAppealCsv(text) {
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

export function parseAppealJson(text) {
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

export function gradeOf(entry) {
  if (entry.password_leak === 1) return 'D';
  if (entry.symptom === 'payment_limited') return 'D';
  if (entry.days_limited >= 7) return 'D';
  if (entry.appeal_count >= 3) return 'D';
  if (entry.days_limited >= 3) return 'C';
  if (entry.appeal_count >= 2) return 'C';
  if (entry.days_limited >= 1) return 'B';
  return 'A';
}

export function materialsFor(entry) {
  const items = [
    '账号归属说明（注册时间、常用设备类型、常用登录城市）',
    '客户端提示原文与截图（已打码）',
    '异常时间线（出现时间、持续天数、已做操作）',
    '已整改说明（改密、清理设备、暂停高风险动作）',
  ];
  if (entry.evidence_count >= 1) items.push('真实交易或聊天凭证（与申诉理由对应，已打码）');
  if (entry.evidence_count >= 3) items.push('历史申诉记录与官方回复');
  if (entry.symptom === 'payment_limited') items.push('真实支付/退款凭证（只保留必要金额与时间）');
  if (entry.password_leak === 1) items.push('账号安全整改记录（改密时间、移除陌生设备）');
  return items;
}

export function actionsFor(entry, grade) {
  const actions = [];
  if (entry.password_leak === 1) actions.push('立即修改密码，检查并移除陌生登录设备');
  if (entry.symptom === 'login_limited') actions.push('固定常用设备与网络，只走登录页官方验证');
  if (entry.symptom === 'friend_limited') actions.push('暂停加人 24–72 小时，检查验证语与添加频率');
  if (entry.symptom === 'message_limited') actions.push('暂停群发、拉群和营销话术，先恢复一对一聊天');
  if (entry.symptom === 'payment_limited') actions.push('整理真实交易/退款凭证，只走支付官方入口');
  if (entry.symptom === 'unknown') actions.push('记录提示原文，从客户端帮助入口自查');
  if (entry.evidence_count === 0) actions.push('先补齐账号归属与提示截图，再提交申诉');
  if (entry.appeal_count >= 2) actions.push('不要重复提交同一份材料，先补充新材料再提交');
  if (grade === 'D') actions.push('准备安全整改记录，并通过官方人工客服补充说明');
  if (!actions.length) actions.push('保持当前设备与网络，观察 24 小时并按官方入口自查');
  return actions;
}

export function analyzeAppeals(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const accounts = rows.map((entry) => {
    const grade = gradeOf(entry);
    return {
      ...entry,
      symptom_label: SYMPTOMS[entry.symptom],
      grade,
      channel: GRADE_CHANNELS[grade],
      materials: materialsFor(entry),
      actions: actionsFor(entry, grade),
    };
  });
  const summary = { A: 0, B: 0, C: 0, D: 0 };
  for (const entry of accounts) summary[entry.grade] += 1;
  return {
    accounts,
    summary,
    notes: [
      '分级为启发式自查口径，不是微信官方标准。',
      '不承诺解封、恢复时间或通过率；结果以官方审核为准。',
      '账号代号必须是字母+数字的自定义代号，禁止手机号/QQ号/真实微信号。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微账号申诉状态诊断');
  lines.push('');
  lines.push('> 分级是启发式自查口径，不是平台官方标准；不承诺解封或恢复时间。');
  lines.push('');
  lines.push('| 账号代号 | 提示类型 | 持续天数 | 申诉次数 | 材料数 | 分级 | 建议渠道 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.accounts) {
    lines.push(`| ${entry.account_code} | ${entry.symptom_label} | ${entry.days_limited} | ${entry.appeal_count} | ${entry.evidence_count} | ${entry.grade} | ${entry.channel} |`);
  }
  lines.push('');
  lines.push(`分级汇总：A ${result.summary.A} · B ${result.summary.B} · C ${result.summary.C} · D ${result.summary.D}`);
  for (const entry of result.accounts) {
    lines.push('');
    lines.push(`### ${entry.account_code}（${entry.grade} 级）`);
    lines.push('');
    lines.push('材料：');
    for (const item of entry.materials) lines.push(`- ${item}`);
    lines.push('');
    lines.push('优先动作：');
    for (const item of entry.actions) lines.push(`- ${item}`);
  }
  lines.push('');
  lines.push('边界：只提供官方申诉与合规自查建议，不提供代申诉、伪造材料或付费加速；结果以微信官方审核为准。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseAppealJson(trimmed);
  return parseAppealCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/account-appeal.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: account_code, symptom, days_limited, appeal_count, evidence_count, password_leak',
      'symptom: login_limited | friend_limited | message_limited | payment_limited | unknown',
      '分级: A 轻微 / B 短期 / C 需补材料 / D 高风险或长期未恢复',
      '账号代号必须含小写字母，禁止手机号/QQ号/真实微信号。',
      '只做确定性分级，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供申诉状态 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeAppeals(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[account-appeal] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
