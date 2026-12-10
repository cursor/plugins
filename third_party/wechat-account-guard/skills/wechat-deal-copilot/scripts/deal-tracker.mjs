#!/usr/bin/env node
// 订单跟进诊断：只做台账风险分级与跟进建议，不代收款、不执行退款、不修改订单。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['order_code', 'stage', 'quote_yuan', 'paid_yuan', 'delay_days'];
export const STAGES = ['quote', 'paid', 'closed', 'dispute'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,5}$/;
const AMOUNT_RE = /^\d{1,9}(\.\d{1,2})?$/;

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.stage === 'quote') risks.push('报价未清');
  if (entry.paid_yuan < entry.quote_yuan) risks.push('收款未齐');
  if (entry.stage === 'dispute') risks.push('售后争议');
  if (entry.delay_days > 14) risks.push('长期停滞');
  return risks;
}

export function priorityOf(entry) {
  if (entry.stage === 'dispute') return 'P0';
  if (riskTypesOf(entry).length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.stage === 'dispute') actions.push('当天响应：先安抚情绪再核实事实，24 小时内给补发/原路退款二选一方案');
  if (entry.risks.includes('报价未清')) actions.push('给出报价有效期与决策日，到期前提醒一次；两次不决策就降频');
  if (entry.risks.includes('收款未齐')) actions.push('核对尾款节点，约定到账日期并登记；逾期未收转入周度复盘定坏账口径');
  if (entry.risks.includes('长期停滞')) actions.push('换跟进角度：新信息或新方案触发一次联系，再无回应则归档');
  if (entry.priority === 'P2') actions.push('保持节奏，按 7 天承接 SOP 正常跟进');
  return actions;
}

function parseInt0(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!INT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为 0–99999 的整数天数`);
  return Number(text);
}

function parseAmount(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!AMOUNT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为金额数字（最多两位小数，不带单位）`);
  return Math.round(Number(text) * 100) / 100;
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
  const stage = String(row.stage || '').trim().toLowerCase();
  if (!STAGES.includes(stage)) throw new Error(`第 ${index} 行 stage 必须是 ${STAGES.join('/')} 之一`);
  const quote_yuan = parseAmount(row.quote_yuan, index, 'quote_yuan');
  const paid_yuan = parseAmount(row.paid_yuan, index, 'paid_yuan');
  if (paid_yuan > quote_yuan) throw new Error(`第 ${index} 行 paid_yuan 不能大于 quote_yuan`);
  const delay_days = parseInt0(row.delay_days, index, 'delay_days');
  return { order_code, stage, quote_yuan, paid_yuan, delay_days };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.order_code)) dup.add(row.order_code);
    seen.add(row.order_code);
  }
  if (dup.size) throw new Error(`order_code 重复，一个订单一行：${[...dup].join(', ')}`);
}

export function parseDealCsv(text) {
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

export function parseDealJson(text) {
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

export function analyzeDeals(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const risks = riskTypesOf(entry);
    const priority = priorityOf(entry);
    return { ...entry, risks, priority, actions: actionsFor({ ...entry, risks, priority }) };
  });
  const count = (fn) => items.filter(fn).length;
  const sum = (key) => Math.round(items.reduce((acc, item) => acc + item[key], 0) * 100) / 100;
  const quoteTotal = sum('quote_yuan');
  const paidTotal = sum('paid_yuan');
  return {
    items,
    summary: {
      total: items.length,
      quote_count: count((i) => i.stage === 'quote'),
      paid_count: count((i) => i.stage === 'paid'),
      closed_count: count((i) => i.stage === 'closed'),
      dispute_count: count((i) => i.stage === 'dispute'),
      quote_total: quoteTotal,
      paid_total: paidTotal,
      outstanding_total: Math.round((quoteTotal - paidTotal) * 100) / 100,
      stalled_count: count((i) => i.delay_days > 14),
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      '阶段：quote 报价中 / paid 待收款 / closed 已成交 / dispute 售后争议。',
      '风险：报价未清（quote 阶段）、收款未齐（实收<报价）、售后争议、长期停滞（>14 天）。',
      'P0：售后争议，当天响应；命中任一风险为 P1；健康订单为 P2。',
      '只做台账诊断与话术模板，不代收款、不执行退款、不修改订单。',
    ],
  };
}

const STAGE_LABEL = { quote: '报价中', paid: '待收款', closed: '已成交', dispute: '售后争议' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微订单跟进与交易诊断报告');
  lines.push('');
  lines.push('> 争议优先、收款闭环；只做台账诊断与话术模板，不代收款、不执行退款、不修改订单。');
  lines.push('');
  lines.push('| 订单 | 阶段 | 报价(元) | 实收(元) | 停滞(天) | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    lines.push(`| ${entry.order_code} | ${STAGE_LABEL[entry.stage]} | ${entry.quote_yuan.toFixed(2)} | ${entry.paid_yuan.toFixed(2)} | ${entry.delay_days} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  const s = result.summary;
  lines.push('');
  lines.push(`汇总：${s.total} 单；报价中 ${s.quote_count} / 待收款 ${s.paid_count} / 已成交 ${s.closed_count} / 争议 ${s.dispute_count}；报价合计 ${s.quote_total.toFixed(2)} 元、实收合计 ${s.paid_total.toFixed(2)} 元、未收 ${s.outstanding_total.toFixed(2)} 元；停滞 ${s.stalled_count} 单；P0 ${s.p0_count} / P1 ${s.p1_count} / P2 ${s.p2_count}。`);
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.order_code}（${entry.priority} / ${STAGE_LABEL[entry.stage]} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不虚假承诺、不夸大效果、不私自冲抵、不绕过平台售后规则、不代收代付；涉及合同纠纷或消费者投诉时应咨询专业人士并遵守消费者权益保护法规。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseDealJson(trimmed);
  return parseDealCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/deal-tracker.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: order_code, stage, quote_yuan, paid_yuan, delay_days',
      'stage: quote 报价中 / paid 待收款 / closed 已成交 / dispute 售后争议',
      '风险: 报价未清、收款未齐(实收<报价)、售后争议(P0)、长期停滞>14天',
      '只做台账诊断与话术模板，不代收款、不执行退款，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供订单台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeDeals(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[deal-tracker] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
