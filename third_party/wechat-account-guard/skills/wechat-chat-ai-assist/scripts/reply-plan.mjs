#!/usr/bin/env node
// 会话分级与回复计划：只做结构化指标计算，不读取聊天原文，不发送消息。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['conversation_code', 'intent', 'waiting_minutes', 'inbound_count', 'ai_assisted', 'template_used', 'unresolved_rounds'];
export const INTENTS = ['price', 'product', 'after_sales', 'refund', 'complaint', 'other'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;

const INTENT_BASE = { complaint: 40, refund: 35, after_sales: 30, price: 22, product: 16, other: 10 };
const INTENT_LABEL = { price: '价格', product: '产品', after_sales: '售后', refund: '退款', complaint: '投诉', other: '其他' };
const SLA_MINUTES = { P0: 10, P1: 30, P2: 120, P3: 480 };

export const REPLY_STRUCTURES = {
  price: { structure: '明确口径 → 适用条件 → 下一步', humanCheck: '折扣、最低价、优惠权限', banned: '最低价、保证最低、随便便宜' },
  product: { structure: '结论 → 依据 → 建议', humanCheck: '库存、参数、适用条件', banned: '绝对适合、绝对有效' },
  after_sales: { structure: '共情 → 处理步骤 → 时间预期', humanCheck: '时效、费用、责任划分', banned: '保证修好、肯定免费' },
  refund: { structure: '规则 → 所需信息 → 时效', humanCheck: '退款金额、到账时间', banned: '保证到账、马上退' },
  complaint: { structure: '致歉 → 核实 → 负责人跟进', humanCheck: '补偿、责任、对外口径', banned: '不是我们的问题、随便投诉' },
  other: { structure: '澄清 → 回答 → 下一步', humanCheck: '关键信息是否完整', banned: '应该、可能、大概' },
};

export function scoreOf(entry) {
  let score = INTENT_BASE[entry.intent];
  if (entry.waiting_minutes > 120) score += 30;
  else if (entry.waiting_minutes > 60) score += 20;
  else if (entry.waiting_minutes > 30) score += 10;
  if (entry.inbound_count > 10) score += 15;
  else if (entry.inbound_count > 5) score += 10;
  if (entry.unresolved_rounds > 3) score += 15;
  else if (entry.unresolved_rounds > 1) score += 8;
  return score;
}

export function priorityOf(entry) {
  let priority;
  if (entry.score >= 70) priority = 'P0';
  else if (entry.score >= 50) priority = 'P1';
  else if (entry.score >= 30) priority = 'P2';
  else priority = 'P3';
  if ((entry.intent === 'complaint' || entry.intent === 'refund') && priority !== 'P0' && priority !== 'P1') {
    priority = 'P1';
  }
  return priority;
}

export function aiFitOf(entry) {
  if (entry.intent === 'complaint' || entry.intent === 'refund') return 'human';
  if (entry.ai_assisted && entry.unresolved_rounds >= 2) return 'assist';
  if (entry.intent === 'after_sales') return 'assist';
  if (entry.intent === 'price' && !entry.template_used) return 'assist';
  return 'draft';
}

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.intent === 'complaint') risks.push('投诉会话');
  if (entry.intent === 'refund') risks.push('退款承诺');
  if (entry.intent === 'price' && !entry.template_used) risks.push('价格口径');
  if (entry.waiting_minutes >= 120) risks.push('响应超时');
  if (entry.ai_assisted && entry.unresolved_rounds >= 2) risks.push('草稿未收敛');
  if (entry.unresolved_rounds >= 3) risks.push('多轮未解决');
  return risks;
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.intent === 'complaint') actions.push('先致歉再核实事实，由负责人跟进并给出反馈时间');
  if (entry.intent === 'refund') actions.push('核对退款规则与到账时效，不做提前承诺');
  if (entry.intent === 'price' && !entry.template_used) actions.push('复述公开价格口径，优惠权限转人工确认');
  if (entry.waiting_minutes >= 120) actions.push('已超时：先用一句话接住客户，并说明何时给完整答复');
  if (entry.ai_assisted && entry.unresolved_rounds >= 2) actions.push('停止重复 AI 草稿，切换人工处理');
  if (entry.ai_fit === 'human') actions.push('由人工回复，发送前确认金额、时效与承诺');
  else if (entry.ai_fit === 'assist') actions.push('人工先确认关键信息，AI 只给回复要点');
  else actions.push('AI 起草后人工抽查金额、时间、承诺、隐私、语气');
  return actions;
}

function parseNonNegativeInt(value, index, col, max) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!/^\d+$/.test(text)) throw new Error(`第 ${index} 行 ${col} 不是非负整数`);
  const num = Number(text);
  if (num > max) throw new Error(`第 ${index} 行 ${col} 超出 0–${max}`);
  return num;
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 conversation_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 conversation_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 conversation_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const conversation_code = normalizeCode(row.conversation_code, index);
  const intent = String(row.intent || '').trim().toLowerCase();
  if (!INTENTS.includes(intent)) throw new Error(`第 ${index} 行 intent 必须是 ${INTENTS.join('/')} 之一`);
  const waiting_minutes = parseNonNegativeInt(row.waiting_minutes, index, 'waiting_minutes', 10080);
  const inbound_count = parseNonNegativeInt(row.inbound_count, index, 'inbound_count', 100000);
  if (inbound_count < 1) throw new Error(`第 ${index} 行 inbound_count 至少为 1`);
  const unresolved_rounds = parseNonNegativeInt(row.unresolved_rounds, index, 'unresolved_rounds', 100);
  const ai_assisted = parseNonNegativeInt(row.ai_assisted, index, 'ai_assisted', 1);
  const template_used = parseNonNegativeInt(row.template_used, index, 'template_used', 1);
  return { conversation_code, intent, waiting_minutes, inbound_count, ai_assisted, template_used, unresolved_rounds };
}

export function parseReplyCsv(text) {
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

export function parseReplyJson(text) {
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

export function analyzeReplyPlan(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const sessions = rows.map((entry) => {
    const score = scoreOf(entry);
    const withScore = { ...entry, score };
    const priority = priorityOf(withScore);
    const ai_fit = aiFitOf(withScore);
    const withPlan = { ...withScore, priority, ai_fit };
    const risks = riskTypesOf(withPlan);
    const completed = { ...withPlan, risks };
    return {
      ...completed,
      sla_minutes: SLA_MINUTES[priority],
      reply_structure: REPLY_STRUCTURES[entry.intent],
      actions: actionsFor(completed),
    };
  });
  const countPriority = (p) => sessions.filter((entry) => entry.priority === p).length;
  const countFit = (fit) => sessions.filter((entry) => entry.ai_fit === fit).length;
  const totalWaiting = sessions.reduce((sum, entry) => sum + entry.waiting_minutes, 0);
  return {
    sessions,
    summary: {
      total: sessions.length,
      p0_count: countPriority('P0'),
      p1_count: countPriority('P1'),
      p2_count: countPriority('P2'),
      p3_count: countPriority('P3'),
      human_count: countFit('human'),
      assist_count: countFit('assist'),
      draft_count: countFit('draft'),
      ai_assisted_count: sessions.filter((entry) => entry.ai_assisted).length,
      avg_waiting: Math.round((totalWaiting / sessions.length) * 10) / 10,
      overdue_count: sessions.filter((entry) => entry.waiting_minutes >= 120).length,
    },
    notes: [
      '紧急度分数只用于排班优先级，不代表客户价值。',
      '投诉与退款会话最低 P1，且必须由人工回复。',
      '不读取聊天原文，不自动发送消息；AI 草稿必须人工确认。',
    ],
  };
}

const FIT_LABEL = { draft: 'AI 起草+人工确认', assist: 'AI 要点+人工主导', human: '必须人工' };
const PRIORITY_ORDER = { P0: 0, P1: 1, P2: 2, P3: 3 };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微会话提效与回复计划');
  lines.push('');
  lines.push('> 分数只用于排班优先级；投诉与退款必须人工回复；AI 只起草，人工确认后发送。');
  lines.push('');
  lines.push('| 会话代号 | 意图 | 等待(分) | 消息数 | 未解决轮次 | 分数 | 优先级 | AI 分工 | SLA(分) | 风险 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  const ordered = [...result.sessions].sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] || b.score - a.score);
  for (const entry of ordered) {
    lines.push(`| ${entry.conversation_code} | ${INTENT_LABEL[entry.intent]} | ${entry.waiting_minutes} | ${entry.inbound_count} | ${entry.unresolved_rounds} | ${entry.score} | ${entry.priority} | ${FIT_LABEL[entry.ai_fit]} | ${entry.sla_minutes} | ${entry.risks.join(' / ') || '—'} |`);
  }
  lines.push('');
  lines.push(`汇总：${result.summary.total} 个会话，P0 ${result.summary.p0_count} / P1 ${result.summary.p1_count} / P2 ${result.summary.p2_count} / P3 ${result.summary.p3_count}；必须人工 ${result.summary.human_count}，AI 起草 ${result.summary.draft_count}，要点辅助 ${result.summary.assist_count}；平均等待 ${result.summary.avg_waiting} 分钟，超时 ${result.summary.overdue_count} 个。`);
  for (const entry of ordered.filter((item) => item.priority === 'P0' || item.ai_fit === 'human')) {
    lines.push('');
    lines.push(`### ${entry.conversation_code}（${entry.priority} / ${FIT_LABEL[entry.ai_fit]} / ${INTENT_LABEL[entry.intent]}）`);
    lines.push(`- 回复结构：${entry.reply_structure.structure}`);
    lines.push(`- 人工确认点：${entry.reply_structure.humanCheck}`);
    lines.push(`- 禁用词：${entry.reply_structure.banned}`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不自动发送消息、不批量私信、不伪造身份；AI 草稿必须人工确认后发送。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseReplyJson(trimmed);
  return parseReplyCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/reply-plan.mjs --input <csv|json> [--out plan.md] [--json]',
      '',
      'CSV 必填列: conversation_code, intent, waiting_minutes, inbound_count, ai_assisted, template_used, unresolved_rounds',
      'intent: price / product / after_sales / refund / complaint / other',
      '分数: 意图基础分 + 等待 + 消息量 + 未解决轮次；分级 P0–P3',
      '规则: 投诉/退款最低 P1 且必须人工；AI 草稿连续两轮未解决则转人工',
      '只生成回复计划，不读取聊天原文，不自动发送消息，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供会话 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeReplyPlan(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[reply-plan] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
