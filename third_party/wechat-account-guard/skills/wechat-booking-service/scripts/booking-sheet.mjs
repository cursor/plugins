#!/usr/bin/env node
// 预约台账诊断：只做排期分级与回访提醒，不自动外呼、不强制扣款、不虚假排期。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['booking_code', 'service', 'slot_in_days', 'deposit_yuan', 'status', 'last_callback_days'];
export const STATUS_VALUES = ['booked', 'visited', 'noshow', 'cancelled'];

export const LARGE_DEPOSIT = 1000;
export const NOSHOW_CALLBACK_MAX = 3;
export const VISIT_CALLBACK_MAX = 7;

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,3}$/;
const AMOUNT_RE = /^\d+(\.\d{1,2})?$/;

const round1 = (n) => Math.round(n * 10) / 10;

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.status === 'booked' && entry.slot_in_days <= 1) risks.push('今日到店');
  if (entry.status === 'noshow' && entry.last_callback_days > NOSHOW_CALLBACK_MAX) risks.push('爽约未回访');
  if (entry.deposit_yuan >= LARGE_DEPOSIT) risks.push('大额定金');
  if (entry.status === 'visited' && entry.last_callback_days > VISIT_CALLBACK_MAX) risks.push('回访超期');
  return risks;
}

export function priorityOf(entry) {
  if (entry.status === 'booked' && entry.slot_in_days <= 1) return 'P0';
  if (riskTypesOf(entry).length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.status === 'booked' && entry.slot_in_days <= 1) actions.push('当天一对一确认：时间、地址、准备事项，不群发');
  if (entry.status === 'noshow' && entry.last_callback_days > NOSHOW_CALLBACK_MAX) actions.push('24 小时内人工回访：了解爽约原因、改约一次，不指责');
  if (entry.deposit_yuan >= LARGE_DEPOSIT) actions.push('大额定金当天语音/电话确认：服务内容、时间、退款规则并登记');
  if (entry.status === 'visited' && entry.last_callback_days > VISIT_CALLBACK_MAX) actions.push('本周完成履约回访：服务确认 + 复购引导，单次一条');
  if (!entry.risks.length) actions.push('按排期正常履约，到店后 7 天内完成回访');
  return actions;
}

function parseAmount(value, index) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!AMOUNT_RE.test(text)) throw new Error(`第 ${index} 行 deposit_yuan 需为最多两位小数的非负金额`);
  return Number(text);
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 booking_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 booking_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 booking_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const booking_code = normalizeCode(row.booking_code, index);
  const service = String(row.service || '').trim();
  if (!service) throw new Error(`第 ${index} 行 service 不能为空`);
  if (service.length > 20) throw new Error(`第 ${index} 行 service 最长 20 字`);
  const slotText = String(row.slot_in_days === undefined || row.slot_in_days === null ? '' : row.slot_in_days).trim();
  if (!INT_RE.test(slotText)) throw new Error(`第 ${index} 行 slot_in_days 需为 0–999 的整数天数`);
  const deposit_yuan = parseAmount(row.deposit_yuan, index);
  const status = String(row.status || '').trim().toLowerCase();
  if (!STATUS_VALUES.includes(status)) throw new Error(`第 ${index} 行 status 必须是 ${STATUS_VALUES.join('/')} 之一`);
  const callbackText = String(row.last_callback_days === undefined || row.last_callback_days === null ? '' : row.last_callback_days).trim();
  if (!INT_RE.test(callbackText)) throw new Error(`第 ${index} 行 last_callback_days 需为 0–999 的整数天数`);
  return { booking_code, service, slot_in_days: Number(slotText), deposit_yuan, status, last_callback_days: Number(callbackText) };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.booking_code)) dup.add(row.booking_code);
    seen.add(row.booking_code);
  }
  if (dup.size) throw new Error(`booking_code 重复，一个预约一行：${[...dup].join(', ')}`);
}

export function parseBookingCsv(text) {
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

export function parseBookingJson(text) {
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

export function analyzeBookings(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const risks = riskTypesOf(entry);
    const completed = { ...entry, risks };
    const priority = priorityOf(completed);
    return { ...completed, priority, actions: actionsFor(completed) };
  });
  const count = (fn) => items.filter(fn).length;
  const sum = (key) => items.reduce((acc, item) => acc + item[key], 0);
  const bookedCount = count((i) => i.status === 'booked');
  const visitedCount = count((i) => i.status === 'visited');
  const noshowCount = count((i) => i.status === 'noshow');
  const fulfilled = visitedCount + noshowCount;
  return {
    items,
    summary: {
      total: items.length,
      booked_count: bookedCount,
      visited_count: visitedCount,
      noshow_count: noshowCount,
      cancelled_count: count((i) => i.status === 'cancelled'),
      today_count: count((i) => i.risks.includes('今日到店')),
      noshow_uncalled_count: count((i) => i.risks.includes('爽约未回访')),
      large_deposit_count: count((i) => i.risks.includes('大额定金')),
      visit_overdue_count: count((i) => i.risks.includes('回访超期')),
      deposit_total: sum('deposit_yuan'),
      visit_rate: fulfilled > 0 ? round1((visitedCount / fulfilled) * 100) : null,
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      `风险：今日到店(待到店且剩余≤1天)、爽约未回访(爽约且超${NOSHOW_CALLBACK_MAX}天未回访)、大额定金(≥${LARGE_DEPOSIT}元)、回访超期(已到店且超${VISIT_CALLBACK_MAX}天)。`,
      'P0：今日到店（当天一对一确认）；P1：命中其余风险；P2：正常履约。',
      '到店率 = 已到店 /（已到店 + 爽约）；提醒必须人工发送，不自动外呼、不强制扣款。',
    ],
  };
}

const STATUS_LABEL = { booked: '待到店', visited: '已到店', noshow: '爽约', cancelled: '已取消' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微预约到店与履约回访报告');
  lines.push('');
  lines.push('> 提醒必须人工发送，不自动外呼、不强制扣款；爽约回访了解原因、改约一次，不指责。');
  lines.push('');
  lines.push('| 预约 | 服务 | 剩余天数 | 定金(元) | 状态 | 未回访天数 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    lines.push(`| ${entry.booking_code} | ${entry.service} | ${entry.slot_in_days} | ${entry.deposit_yuan} | ${STATUS_LABEL[entry.status]} | ${entry.last_callback_days} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  const s = result.summary;
  lines.push('');
  lines.push(`汇总：${s.total} 个预约（待到店 ${s.booked_count} / 已到店 ${s.visited_count} / 爽约 ${s.noshow_count} / 已取消 ${s.cancelled_count}）；今日到店 ${s.today_count}、爽约未回访 ${s.noshow_uncalled_count}、大额定金 ${s.large_deposit_count}、回访超期 ${s.visit_overdue_count}；定金合计 ${s.deposit_total} 元；到店率 ${s.visit_rate === null ? '—' : `${s.visit_rate}%`}；P0 ${s.p0_count} / P1 ${s.p1_count} / P2 ${s.p2_count}。`);
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.booking_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不自动外呼、不强制扣款、不虚假排期、不群发刷屏；涉及定金退款或消费者权益争议时应咨询专业人士并遵守适用法规。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseBookingJson(trimmed);
  return parseBookingCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/booking-sheet.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: booking_code, service, slot_in_days, deposit_yuan, status, last_callback_days',
      'status: booked 待到店 / visited 已到店 / noshow 爽约 / cancelled 已取消',
      '风险: 今日到店(≤1天)、爽约未回访(>3天)、大额定金(≥1000元)、回访超期(已到店>7天)',
      '优先级: 今日到店=P0；命中其余风险=P1；正常履约=P2',
      '只做排期诊断与回访提醒，不自动外呼、不强制扣款，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供预约台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeBookings(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[booking-sheet] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
