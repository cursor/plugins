#!/usr/bin/env node
// 好友治理审计：只做互动分层、风险标记与动作建议，不加人、不私信、不打标签。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['contact_code', 'source', 'last_chat_days', 'month_chats', 'tag_count', 'is_dup'];
export const SOURCES = ['store', 'ads', 'live', 'referral', 'organic'];
export const BOOLS = ['yes', 'no'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,7}$/;

export function engagementTier(days) {
  if (days <= 30) return 'active';
  if (days <= 90) return 'low';
  return 'silent';
}

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.tier === 'silent') risks.push('沉默好友');
  if (entry.tier === 'low') risks.push('低互动');
  if (entry.is_dup === 'yes') risks.push('重复好友');
  if (entry.tag_count === 0) risks.push('无标签');
  return risks;
}

export function priorityOf(entry) {
  if (entry.tier === 'silent' && entry.is_dup === 'yes') return 'P0';
  if (entry.risks.length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.tier === 'silent') actions.push('先判断是否还有需求，一对一唤醒或低成本内容触达，单次只发 1 条');
  if (entry.tier === 'low') actions.push('每 2 周一次轻触达（内容/权益/新品提醒）');
  if (entry.is_dup === 'yes') actions.push('核对是重复添加还是换号，合并档案并保留主会话');
  if (entry.tag_count === 0) actions.push('补打来源与需求首标签，首标签不超过 3 个');
  if (!actions.length) actions.push('维持现有节奏，纳入季度全量分层');
  return actions;
}

function parseInt0(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!INT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为 0–9999999 的整数`);
  return Number(text);
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 contact_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 contact_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 contact_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const contact_code = normalizeCode(row.contact_code, index);
  const source = String(row.source || '').trim().toLowerCase();
  if (!SOURCES.includes(source)) throw new Error(`第 ${index} 行 source 必须是 ${SOURCES.join('/')} 之一`);
  const last_chat_days = parseInt0(row.last_chat_days, index, 'last_chat_days');
  const month_chats = parseInt0(row.month_chats, index, 'month_chats');
  const tag_count = parseInt0(row.tag_count, index, 'tag_count');
  const is_dup = String(row.is_dup || '').trim().toLowerCase();
  if (!BOOLS.includes(is_dup)) throw new Error(`第 ${index} 行 is_dup 必须是 yes/no`);
  return { contact_code, source, last_chat_days, month_chats, tag_count, is_dup };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.contact_code)) dup.add(row.contact_code);
    seen.add(row.contact_code);
  }
  if (dup.size) throw new Error(`contact_code 重复，一个联系人一行；重复好友请用 is_dup 标记：${[...dup].join(', ')}`);
}

export function parseContactCsv(text) {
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
  assertUnique(rows);
  return rows;
}

export function parseContactJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  const rows = data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    return parseRow(item, index + 1);
  });
  assertUnique(rows);
  return rows;
}

export function analyzeContact(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const contacts = rows.map((entry) => {
    const tier = engagementTier(entry.last_chat_days);
    const withTier = { ...entry, tier };
    const risks = riskTypesOf(withTier);
    const completed = { ...withTier, risks };
    const priority = priorityOf(completed);
    return { ...completed, priority, actions: actionsFor(completed) };
  });
  const count = (fn) => contacts.filter(fn).length;
  return {
    contacts,
    summary: {
      total: contacts.length,
      active_count: count((c) => c.tier === 'active'),
      low_count: count((c) => c.tier === 'low'),
      silent_count: count((c) => c.tier === 'silent'),
      dup_count: count((c) => c.is_dup === 'yes'),
      untagged_count: count((c) => c.tag_count === 0),
      p0_count: count((c) => c.priority === 'P0'),
      p1_count: count((c) => c.priority === 'P1'),
      p2_count: count((c) => c.priority === 'P2'),
    },
    notes: [
      '互动分层：距最近聊天 ≤30 天活跃、31–90 天低互动、>90 天沉默。',
      '优先级：沉默且重复好友为 P0；其余命中风险标签为 P1；健康好友为 P2。',
      '结果是按所填数据的确定性计算，不是平台官方状态；不发起加人、私信或打标签操作。',
    ],
  };
}

const TIER_LABEL = { active: '活跃', low: '低互动', silent: '沉默' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微好友治理报告');
  lines.push('');
  lines.push('> 互动分层按最近聊天天数计算；唤醒与合并需人工执行，脚本不代替操作。');
  lines.push('');
  lines.push('| 联系人代号 | 来源 | 最近聊天 | 月互动 | 标签数 | 重复 | 分层 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.contacts) {
    lines.push(`| ${entry.contact_code} | ${entry.source} | ${entry.last_chat_days} 天前 | ${entry.month_chats} | ${entry.tag_count} | ${entry.is_dup} | ${TIER_LABEL[entry.tier]} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  lines.push('');
  lines.push(`汇总：${result.summary.total} 个联系人；活跃 ${result.summary.active_count} / 低互动 ${result.summary.low_count} / 沉默 ${result.summary.silent_count}；重复好友 ${result.summary.dup_count} 个，无标签 ${result.summary.untagged_count} 个；P0 ${result.summary.p0_count} / P1 ${result.summary.p1_count} / P2 ${result.summary.p2_count}。`);
  for (const entry of result.contacts.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.contact_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不批量加人、不自动私信、不自动打标签、不买卖联系人数据；涉及个人信息处理时，应遵守适用的隐私法规并取得必要授权。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseContactJson(trimmed);
  return parseContactCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/contact-audit.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: contact_code, source, last_chat_days, month_chats, tag_count, is_dup',
      'source: store / ads / live / referral / organic；is_dup: yes / no',
      '分层: ≤30 天活跃 / 31–90 低互动 / >90 沉默；沉默且重复好友 = P0',
      '只做确定性分层与动作建议，不加人、不私信、不打标签，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供联系人 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeContact(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[contact-audit] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
