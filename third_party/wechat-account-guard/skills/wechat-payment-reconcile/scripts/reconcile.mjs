#!/usr/bin/env node
// 订单级收款对账：只做金额校验、差异计算、分级与处理建议，不发起支付或退款。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['order_code', 'channel', 'order_amount', 'paid_amount', 'refund_amount', 'fee_amount'];
export const CHANNELS = ['wechat', 'merchant_qr', 'cash', 'bank', 'other'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const AMOUNT_RE = /^\d+(\.\d{1,2})?$/;
const MAX_CENTS = 10000000000;

export function toCents(value) {
  return Math.round(Number(value) * 100);
}

export function yuan(cents) {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  return `${sign}${(abs / 100).toFixed(2)}`;
}

export function statusOf(diff) {
  if (diff === 0) return 'matched';
  return diff > 0 ? 'overpaid' : 'shortpaid';
}

export function priorityOf(entry) {
  if (entry.risks.includes('退款异常') || entry.risks.includes('手续费异常')) return 'P0';
  if (Math.abs(entry.diff) >= 10000) return 'P0';
  if (entry.diff !== 0 || entry.risks.includes('渠道待核')) return 'P1';
  return 'P2';
}

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.refund_amount > entry.paid_amount) risks.push('退款异常');
  if (entry.fee_amount > entry.paid_amount) risks.push('手续费异常');
  if (Math.abs(entry.diff) >= 10000) risks.push('大额差异');
  if (entry.channel === 'other') risks.push('渠道待核');
  return risks;
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.risks.includes('退款异常')) actions.push('冻结该订单，核对退款凭证，由财务复核后再处理');
  if (entry.risks.includes('手续费异常')) actions.push('核对渠道费率与结算单，修正手续费口径');
  if (entry.risks.includes('大额差异')) actions.push('负责人当天复核，登记差异清单并跟进闭环');
  if (entry.risks.includes('渠道待核')) actions.push('补录现金/银行流水后再对账，未补录不得视为平账');
  if (entry.status === 'shortpaid') actions.push('核对订单与收款记录，补齐记录或向客户说明');
  if (entry.status === 'overpaid') actions.push('核对是否重复收款或退款未回填，按流程原路退回');
  if (!actions.length) actions.push('无需处理，纳入本周抽样复核');
  return actions;
}

function parseAmount(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!AMOUNT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为非负金额，最多两位小数`);
  const cents = toCents(text);
  if (cents > MAX_CENTS) throw new Error(`第 ${index} 行 ${col} 超出上限`);
  return cents;
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 order_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 order_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 order_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const order_code = normalizeCode(row.order_code, index);
  const channel = String(row.channel || '').trim().toLowerCase();
  if (!CHANNELS.includes(channel)) throw new Error(`第 ${index} 行 channel 必须是 ${CHANNELS.join('/')} 之一`);
  const order_amount = parseAmount(row.order_amount, index, 'order_amount');
  if (order_amount <= 0) throw new Error(`第 ${index} 行 order_amount 必须大于 0`);
  const paid_amount = parseAmount(row.paid_amount, index, 'paid_amount');
  const refund_amount = parseAmount(row.refund_amount, index, 'refund_amount');
  const fee_amount = parseAmount(row.fee_amount, index, 'fee_amount');
  return { order_code, channel, order_amount, paid_amount, refund_amount, fee_amount };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.order_code)) dup.add(row.order_code);
    seen.add(row.order_code);
  }
  if (dup.size) throw new Error(`order_code 重复，请先确认是否重复导出或重复收款：${[...dup].join(', ')}`);
}

export function parseReconcileCsv(text) {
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

export function parseReconcileJson(text) {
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

export function analyzeReconcile(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const orders = rows.map((entry) => {
    const net_received = entry.paid_amount - entry.refund_amount - entry.fee_amount;
    const diff = net_received - entry.order_amount;
    const status = statusOf(diff);
    const withDerived = { ...entry, net_received, diff, status };
    const risks = riskTypesOf(withDerived);
    const completed = { ...withDerived, risks };
    const priority = priorityOf({ ...completed, risks });
    return { ...completed, priority, actions: actionsFor({ ...completed, risks }) };
  });
  const matched = orders.filter((entry) => entry.status === 'matched');
  const diffOrders = orders.filter((entry) => entry.status !== 'matched');
  const absDiffCents = orders.reduce((sum, entry) => sum + Math.abs(entry.diff), 0);
  const highRisk = orders.filter((entry) => entry.priority === 'P0');
  return {
    orders,
    summary: {
      total: orders.length,
      matched_count: matched.length,
      diff_count: diffOrders.length,
      overpaid_count: orders.filter((entry) => entry.status === 'overpaid').length,
      shortpaid_count: orders.filter((entry) => entry.status === 'shortpaid').length,
      match_rate: Math.round((matched.length / orders.length) * 1000) / 10,
      diff_amount_total: Number(yuan(absDiffCents)),
      high_risk_count: highRisk.length,
    },
    notes: [
      '金额按分计算，差异 = 实收 - 退款 - 手续费 - 订单应收。',
      '对账结果是基于所提供数据的确定性计算，不替代企业财务制度。',
      '不发起收款/退款，不修改订单；退款与冲抵需双人复核。',
    ],
  };
}

function renderDiff(cents) {
  if (cents === 0) return '0.00';
  return `${cents > 0 ? '+' : ''}${yuan(cents)}`;
}

const STATUS_LABEL = { matched: '平账', overpaid: '多收', shortpaid: '少收' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微收款对账报告');
  lines.push('');
  lines.push('> 金额按分计算；差异 = 实收 - 退款 - 手续费 - 订单应收。对账结果不替代企业财务制度。');
  lines.push('');
  lines.push('| 订单代号 | 渠道 | 订单金额 | 实收 | 退款 | 手续费 | 净收款 | 差异 | 状态 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.orders) {
    lines.push(`| ${entry.order_code} | ${entry.channel} | ${yuan(entry.order_amount)} | ${yuan(entry.paid_amount)} | ${yuan(entry.refund_amount)} | ${yuan(entry.fee_amount)} | ${yuan(entry.net_received)} | ${renderDiff(entry.diff)} | ${STATUS_LABEL[entry.status]} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  lines.push('');
  lines.push(`汇总：${result.summary.total} 笔订单，平账 ${result.summary.matched_count} 笔（${result.summary.match_rate}%），差异 ${result.summary.diff_count} 笔（多收 ${result.summary.overpaid_count} / 少收 ${result.summary.shortpaid_count}），差异绝对值合计 ${result.summary.diff_amount_total.toFixed(2)} 元，P0 ${result.summary.high_risk_count} 笔。`);
  for (const entry of result.orders.filter((item) => item.priority === 'P0' || item.risks.length)) {
    lines.push('');
    lines.push(`### ${entry.order_code}（${entry.priority} / ${entry.risks.join('、') || STATUS_LABEL[entry.status]}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不发起收款/退款，不修改订单，不伪造或冲抵流水；涉及税务、劳务或法律纠纷时应咨询专业人士。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseReconcileJson(trimmed);
  return parseReconcileCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/reconcile.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: order_code, channel, order_amount, paid_amount, refund_amount, fee_amount',
      'channel: wechat / merchant_qr / cash / bank / other',
      '计算: net_received = paid - refund - fee；diff = net_received - order',
      '状态: diff=0 平账；diff>0 多收；diff<0 少收',
      '红线: 退款>实收、手续费>实收、同一订单重复出现、渠道为 other 需补流水',
      '只做确定性对账，不发起支付/退款，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供对账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeReconcile(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[reconcile] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
