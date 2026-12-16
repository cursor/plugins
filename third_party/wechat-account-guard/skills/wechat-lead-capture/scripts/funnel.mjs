#!/usr/bin/env node
// 加人漏斗确定性计算：只做算术与阈值分级，不做主观判断。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['channel', 'friend_requests', 'accepted', 'first_reply_30m', 'first_order'];

export const BENCHMARKS = Object.freeze({
  accept: { green: 85, yellow: 60 },
  reply: { green: 80, yellow: 50 },
  order: { green: 15, yellow: 5 },
});

export const STAGE_LABELS = Object.freeze({
  accept: '加人通过率',
  reply: '30 分钟首响率',
  order: '首单转化率',
});

const ACTIONS = Object.freeze({
  accept: [
    '检查渠道码与验证语：一渠道一码，验证语写清「身份 + 来意 + 响应预期」',
    '新号、多号控制加人节奏，避免集中加人；不追求当天加满',
    '核对活码落地页与备注规则，确保来源可追溯',
  ],
  reply: [
    '通过后 5 分钟内发欢迎语，30 分钟内完成首响',
    '欢迎语里带一个开放式问题，降低已读不回',
    '多号值班表明确时段与超时兜底人',
  ],
  order: [
    '首单动作前置：新客说明、体验方案或到店邀约（价格与优惠必须人工确认）',
    'T+1 跟进一次，未回复改换角度，不连续追问',
    '把首单转化计入周度复盘，按渠道看差异',
  ],
});

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

export function parseFunnelCsv(text) {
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
    const channel = String(row.channel || '').slice(0, 40).trim();
    if (!channel) throw new Error(`第 ${i + 1} 行 channel 为空`);
    const numeric = {};
    for (const col of REQUIRED_COLUMNS.slice(1)) {
      const value = Number(row[col]);
      if (!isNonNegativeInt(value)) throw new Error(`第 ${i + 1} 行 ${col} 不是非负整数`);
      numeric[col] = value;
    }
    rows.push({ channel, ...numeric });
  }
  return rows;
}

export function parseFunnelJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    const channel = String(item.channel || '').slice(0, 40).trim();
    if (!channel) throw new Error(`第 ${index + 1} 条 channel 为空`);
    const numeric = {};
    for (const col of REQUIRED_COLUMNS.slice(1)) {
      const value = Number(item[col]);
      if (!isNonNegativeInt(value)) throw new Error(`第 ${index + 1} 条 ${col} 不是非负整数`);
      numeric[col] = value;
    }
    return { channel, ...numeric };
  });
}

export function rate(numerator, denominator) {
  if (!denominator) return null;
  return Math.round((numerator / denominator) * 1000) / 10;
}

export function gradeOf(value, bench = BENCHMARKS.accept) {
  if (value === null || value === undefined) return 'unknown';
  if (value >= bench.green) return 'green';
  if (value >= bench.yellow) return 'yellow';
  return 'red';
}

const SEVERITY = { red: 3, yellow: 2, green: 1, unknown: 0 };

function aggregateByChannel(rows) {
  const map = new Map();
  for (const row of rows) {
    const current = map.get(row.channel) || {
      channel: row.channel,
      friend_requests: 0,
      accepted: 0,
      first_reply_30m: 0,
      first_order: 0,
    };
    current.friend_requests += row.friend_requests;
    current.accepted += row.accepted;
    current.first_reply_30m += row.first_reply_30m;
    current.first_order += row.first_order;
    map.set(row.channel, current);
  }
  return [...map.values()];
}

function diagnoseChannel(entry) {
  const rates = {
    accept: rate(entry.accepted, entry.friend_requests),
    reply: rate(entry.first_reply_30m, entry.accepted),
    order: rate(entry.first_order, entry.accepted),
  };
  const grades = {
    accept: gradeOf(rates.accept, BENCHMARKS.accept),
    reply: gradeOf(rates.reply, BENCHMARKS.reply),
    order: gradeOf(rates.order, BENCHMARKS.order),
  };
  const known = Object.entries(grades).filter(([, g]) => g !== 'unknown');
  const overall = known.length
    ? known.reduce((worst, [, g]) => (SEVERITY[g] > SEVERITY[worst] ? g : worst), 'green')
    : 'unknown';

  const redStage = ['accept', 'reply', 'order'].find((stage) => grades[stage] === 'red');
  let bottleneck = redStage || null;
  if (!bottleneck) {
    const candidates = ['accept', 'reply', 'order']
      .filter((stage) => grades[stage] === 'yellow')
      .map((stage) => ({ stage, gap: BENCHMARKS[stage].green - (rates[stage] ?? 0) }))
      .sort((a, b) => b.gap - a.gap);
    bottleneck = candidates.length ? candidates[0].stage : null;
  }

  const actions = bottleneck ? ACTIONS[bottleneck] : [];
  return {
    ...entry,
    rates,
    grades,
    overall,
    bottleneck,
    bottleneck_label: bottleneck ? STAGE_LABELS[bottleneck] : null,
    actions,
  };
}

export function analyzeFunnel(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const channels = aggregateByChannel(rows).map(diagnoseChannel);
  const totalsRaw = channels.reduce(
    (acc, entry) => {
      acc.friend_requests += entry.friend_requests;
      acc.accepted += entry.accepted;
      acc.first_reply_30m += entry.first_reply_30m;
      acc.first_order += entry.first_order;
      return acc;
    },
    { channel: '合计', friend_requests: 0, accepted: 0, first_reply_30m: 0, first_order: 0 },
  );
  const totals = diagnoseChannel(totalsRaw);
  return {
    channels,
    totals,
    benchmarks: BENCHMARKS,
    notes: [
      '阈值为启发式自查口径，不是微信官方标准。',
      '首单转化率 = 首单数 / 通过好友数；30 分钟首响率 = 30 分钟内首响数 / 通过好友数。',
      '分母为 0 的环节标记为 unknown，不参与总体分级。',
    ],
  };
}

function formatPct(value) {
  return value === null ? '—' : `${value}%`;
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微加人漏斗诊断');
  lines.push('');
  lines.push('> 阈值是启发式自查口径，不是平台官方标准。');
  lines.push('');
  lines.push('| 渠道 | 加人数 | 通过率 | 30 分钟首响率 | 首单率 | 总体 | 瓶颈 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of [...result.channels, result.totals]) {
    lines.push(
      `| ${entry.channel} | ${entry.friend_requests} | ${formatPct(entry.rates.accept)} | ${formatPct(entry.rates.reply)} | ${formatPct(entry.rates.order)} | ${entry.overall} | ${entry.bottleneck_label || '—'} |`,
    );
  }
  const actionable = [...result.channels, result.totals].filter((entry) => entry.actions.length);
  for (const entry of actionable) {
    lines.push('');
    lines.push(`### 优先动作：${entry.channel}`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不提供批量加人、自动通过或规避风控的方法；通过率受平台规则影响，本表只用于自查。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseFunnelJson(trimmed);
  return parseFunnelCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/funnel.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: channel, friend_requests, accepted, first_reply_30m, first_order',
      '阈值: 通过率 <60 红 / 60–85 黄 / ≥85 绿；首响率 <50 红 / 50–80 黄 / ≥80 绿；首单率 <5 红 / 5–15 黄 / ≥15 绿',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供漏斗 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeFunnel(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[funnel] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
