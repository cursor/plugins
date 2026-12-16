#!/usr/bin/env node
// 客户 RFM 分层：只做字段校验、打分、分层与动作建议，不做主观判断。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['contact_code', 'last_purchase_days', 'order_count', 'avg_order_amount', 'last_interact_days', 'tag_count'];

const CONTACT_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;

export const ACTIONS = Object.freeze({
  新客待转化: '48 小时内完成首单引导，给一个明确动作（体验、到店、试用）',
  重要价值: '保持专属服务，邀请转介绍；每周 1 次轻触达',
  重要保持: '一对一唤醒，给老客权益；不要只群发',
  重要发展: '复购提醒 + 搭配推荐，提升购买频次',
  重要挽留: '先做一次流失原因回访，再决定挽回动作',
  一般价值: '用内容或活动提升频次，不单独投入过多人力',
  沉默客户: '低成本内容触达一次，不连续追问',
  流失预警: '专属挽回：负责人一对一联系，记录流失原因',
  一般客户: '按内容日历触达，季度复核一次',
});

const PRIORITY = Object.freeze({
  重要价值: 'P0',
  重要保持: 'P0',
  重要挽留: 'P0',
  流失预警: 'P0',
  新客待转化: 'P1',
  重要发展: 'P1',
  一般价值: 'P2',
  沉默客户: 'P2',
  一般客户: 'P3',
});

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function normalizeContactCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 contact_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 contact_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CONTACT_RE.test(code)) throw new Error(`第 ${index} 行 contact_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const contactCode = normalizeContactCode(row.contact_code, index);
  const numeric = {};
  for (const col of ['last_purchase_days', 'order_count', 'avg_order_amount', 'last_interact_days', 'tag_count']) {
    const value = Number(row[col]);
    if (!isNonNegativeInt(value)) throw new Error(`第 ${index} 行 ${col} 不是非负整数`);
    numeric[col] = value;
  }
  if (numeric.last_purchase_days > 3650) throw new Error(`第 ${index} 行 last_purchase_days 超出 0–3650`);
  if (numeric.order_count > 10000) throw new Error(`第 ${index} 行 order_count 超出 0–10000`);
  if (numeric.avg_order_amount > 1000000) throw new Error(`第 ${index} 行 avg_order_amount 超出 0–1000000`);
  if (numeric.last_interact_days > 3650) throw new Error(`第 ${index} 行 last_interact_days 超出 0–3650`);
  if (numeric.tag_count > 50) throw new Error(`第 ${index} 行 tag_count 超出 0–50`);
  return { contact_code: contactCode, ...numeric };
}

export function parseCustomerCsv(text) {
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

export function parseCustomerJson(text) {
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

export function scoreR(days, orders) {
  if (orders === 0) return 1;
  if (days <= 30) return 4;
  if (days <= 60) return 3;
  if (days <= 120) return 2;
  return 1;
}

export function scoreF(orders) {
  if (orders >= 10) return 4;
  if (orders >= 5) return 3;
  if (orders >= 2) return 2;
  return 1;
}

export function scoreM(avgAmount, orders) {
  if (orders === 0) return 1;
  if (avgAmount >= 1000) return 4;
  if (avgAmount >= 500) return 3;
  if (avgAmount >= 200) return 2;
  return 1;
}

export function segmentOf(entry) {
  if (entry.order_count === 0) return '新客待转化';
  const r = scoreR(entry.last_purchase_days, entry.order_count);
  const f = scoreF(entry.order_count);
  const m = scoreM(entry.avg_order_amount, entry.order_count);
  if (r === 1 && f >= 3 && m >= 3) return '流失预警';
  if (r >= 3 && f >= 3 && m >= 3) return '重要价值';
  if (r < 3 && f >= 3 && m >= 3) return '重要保持';
  if (r >= 3 && f >= 3 && m < 3) return '重要发展';
  if (r < 3 && f >= 3 && m < 3) return '重要挽留';
  if (r >= 3 && f < 3 && m >= 3) return '一般价值';
  if (r < 3 && f < 3 && m < 3 && entry.last_interact_days > 90) return '沉默客户';
  return '一般客户';
}

export function analyzeCustomers(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const customers = rows.map((entry) => {
    const r = scoreR(entry.last_purchase_days, entry.order_count);
    const f = scoreF(entry.order_count);
    const m = scoreM(entry.avg_order_amount, entry.order_count);
    const segment = segmentOf(entry);
    const suggestions = [];
    if (entry.tag_count < 3) suggestions.push('补齐来源/需求/价值首标签');
    if (['重要价值', '重要保持', '重要挽留', '流失预警'].includes(segment)) suggestions.push('标记为高价值并指定负责人');
    if (segment === '沉默客户' || segment === '流失预警') suggestions.push('先确认是否还有需求，再决定唤醒或归档');
    if (!suggestions.length) suggestions.push('保持现有标签，季度复核');
    return {
      ...entry,
      rfm: { r, f, m },
      segment,
      priority: PRIORITY[segment],
      action: ACTIONS[segment],
      suggestions,
    };
  });

  const bySegment = {};
  const byPriority = { P0: 0, P1: 0, P2: 0, P3: 0 };
  for (const entry of customers) {
    bySegment[entry.segment] = (bySegment[entry.segment] || 0) + 1;
    byPriority[entry.priority] += 1;
  }
  return {
    customers,
    summary: { by_segment: bySegment, by_priority: byPriority },
    notes: [
      'RFM 阈值是启发式自查口径，不是平台官方标准。',
      '未购买客户按新客待转化处理，不因互动频繁判为高价值。',
      '客户代号必须是字母+数字的自定义代号，禁止手机号/QQ号/真实微信号。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微客户 RFM 分层诊断');
  lines.push('');
  lines.push('> 阈值是启发式自查口径，不是平台官方标准；不承诺复购率或收益。');
  lines.push('');
  lines.push('| 客户代号 | R | F | M | 分层 | 优先级 | 下一步动作 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.customers) {
    lines.push(`| ${entry.contact_code} | ${entry.rfm.r} | ${entry.rfm.f} | ${entry.rfm.m} | ${entry.segment} | ${entry.priority} | ${entry.action} |`);
  }
  lines.push('');
  lines.push(`优先级汇总：P0 ${result.summary.by_priority.P0} · P1 ${result.summary.by_priority.P1} · P2 ${result.summary.by_priority.P2} · P3 ${result.summary.by_priority.P3}`);
  lines.push('');
  lines.push('### 分层汇总');
  for (const [segment, count] of Object.entries(result.summary.by_segment)) {
    lines.push(`- ${segment}：${count}`);
  }
  for (const entry of result.customers.filter((item) => item.priority === 'P0' || item.priority === 'P1')) {
    lines.push('');
    lines.push(`#### ${entry.contact_code}（${entry.segment} / ${entry.priority}）`);
    for (const suggestion of entry.suggestions) lines.push(`- ${suggestion}`);
  }
  lines.push('');
  lines.push('边界：不批量打标签、不自动私信、不导出客户隐私；分层结果只用于自查与排优先级。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseCustomerJson(trimmed);
  return parseCustomerCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/customer-profile.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: contact_code, last_purchase_days, order_count, avg_order_amount, last_interact_days, tag_count',
      'R 分: ≤30 天 4 / 31–60 3 / 61–120 2 / >120 或未购 1',
      'F 分: ≥10 单 4 / 5–9 3 / 2–4 2 / 0–1 1',
      'M 分: ≥1000 元 4 / 500–999 3 / 200–499 2 / <200 或未购 1',
      '客户代号必须含小写字母，禁止手机号/QQ号/真实微信号。',
      '只做确定性分层，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供客户数据 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeCustomers(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[customer-profile] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
