#!/usr/bin/env node
// 企微经营漏斗确定性计算：只做转化率算术与阈值分级，不做增长预测。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['period', 'new_adds', 'active', 'converted', 'repeat'];

export const BENCHMARKS = Object.freeze({
  activity: { green: 60, yellow: 30 },
  conversion: { green: 15, yellow: 5 },
  repeat: { green: 20, yellow: 8 },
});

export const STAGE_LABELS = Object.freeze({
  activity: '活跃率',
  conversion: '转化率',
  repeat: '复购率',
});

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function parseRow(item, index) {
  const period = String(item.period || '').slice(0, 20).trim();
  if (!period) throw new Error(`第 ${index + 1} 条 period 为空`);
  const numeric = {};
  for (const col of REQUIRED_COLUMNS.slice(1)) {
    const value = Number(item[col]);
    if (!isNonNegativeInt(value)) throw new Error(`第 ${index + 1} 条 ${col} 不是非负整数`);
    numeric[col] = value;
  }
  return { period, ...numeric };
}

export function parseBiCsv(text) {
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
    rows.push(parseRow(row, i - 1));
  }
  return rows;
}

export function parseBiJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

function rate(numerator, denominator) {
  if (!denominator) return null;
  return Math.round((numerator / denominator) * 1000) / 10;
}

export function gradeOf(value, bench) {
  if (value === null || value === undefined) return 'unknown';
  if (value >= bench.green) return 'green';
  if (value >= bench.yellow) return 'yellow';
  return 'red';
}

const SEVERITY = { red: 3, yellow: 2, green: 1, unknown: 0 };

function diagnosePeriod(row) {
  const rates = {
    activity: rate(row.active, row.new_adds),
    conversion: rate(row.converted, row.active),
    repeat: rate(row.repeat, row.converted),
  };
  const grades = {
    activity: gradeOf(rates.activity, BENCHMARKS.activity),
    conversion: gradeOf(rates.conversion, BENCHMARKS.conversion),
    repeat: gradeOf(rates.repeat, BENCHMARKS.repeat),
  };
  const known = Object.entries(grades).filter(([, g]) => g !== 'unknown');
  const overall = known.length
    ? known.reduce((worst, [, g]) => (SEVERITY[g] > SEVERITY[worst] ? g : worst), 'green')
    : 'unknown';
  const redStage = ['activity', 'conversion', 'repeat'].find((stage) => grades[stage] === 'red');
  let bottleneck = redStage || null;
  if (!bottleneck) {
    const candidates = ['activity', 'conversion', 'repeat']
      .filter((stage) => grades[stage] === 'yellow')
      .map((stage) => ({ stage, gap: BENCHMARKS[stage].green - (rates[stage] ?? 0) }))
      .sort((a, b) => b.gap - a.gap);
    bottleneck = candidates.length ? candidates[0].stage : null;
  }
  const actions = [];
  if (bottleneck === 'activity') {
    actions.push('活跃率偏弱先修承接与内容触达：检查欢迎语、标签与触达节奏，不是先拉新');
  } else if (bottleneck === 'conversion') {
    actions.push('转化率偏弱检查报价、话术与异议应对；价格与优惠由业务确认');
  } else if (bottleneck === 'repeat') {
    actions.push('复购率偏弱排会员权益与到期提醒，按复购周期设提醒节奏');
  }
  return {
    ...row,
    rates,
    grades,
    overall,
    bottleneck,
    bottleneck_label: bottleneck ? STAGE_LABELS[bottleneck] : null,
    actions,
  };
}

export function analyzeBi(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的周期数据行');
  const periods = rows.map(diagnosePeriod);
  const known = periods.filter((entry) => entry.overall !== 'unknown');
  const overall = known.length
    ? known.some((entry) => entry.overall === 'red') ? 'red'
      : known.some((entry) => entry.overall === 'yellow') ? 'yellow' : 'green'
    : 'unknown';
  const bottleneckCounts = { activity: 0, conversion: 0, repeat: 0 };
  for (const entry of periods) {
    if (entry.bottleneck) bottleneckCounts[entry.bottleneck] += 1;
  }
  let dominantBottleneck = null;
  let maxCount = 0;
  for (const [stage, count] of Object.entries(bottleneckCounts)) {
    if (count > maxCount) {
      maxCount = count;
      dominantBottleneck = stage;
    }
  }
  return {
    periods,
    overall,
    bottleneck_counts: bottleneckCounts,
    dominant_bottleneck: dominantBottleneck,
    dominant_bottleneck_label: dominantBottleneck ? STAGE_LABELS[dominantBottleneck] : null,
    benchmarks: BENCHMARKS,
    notes: [
      '漏斗阈值（活跃 60/30、转化 15/5、复购 20/8）为启发式自查口径，不是企业微信官方标准。',
      '活跃率 = 活跃 ÷ 新增；转化率 = 成交 ÷ 活跃；复购率 = 复购 ÷ 成交；分母为 0 标 unknown。',
      '瓶颈 = 红色段优先，否则取距绿线差距最大的黄色段；连续两个周期以上偏弱才定性，避免单月波动误判。',
    ],
  };
}

function formatPct(value) {
  return value === null ? '—' : `${value}%`;
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 经营漏斗诊断');
  lines.push('');
  lines.push('> 阈值是启发式自查口径，不是平台官方标准；口径由业务负责人确认。');
  lines.push('');
  lines.push('| 周期 | 新增 | 活跃率 | 转化率 | 复购率 | 总体 | 瓶颈 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.periods) {
    lines.push(
      `| ${entry.period} | ${entry.new_adds} | ${formatPct(entry.rates.activity)} | ${formatPct(entry.rates.conversion)} | ${formatPct(entry.rates.repeat)} | ${entry.overall} | ${entry.bottleneck_label || '—'} |`,
    );
  }
  if (result.dominant_bottleneck_label) {
    lines.push('');
    lines.push(`### 主瓶颈：${result.dominant_bottleneck_label}（${result.bottleneck_counts[result.dominant_bottleneck]} 个周期命中）`);
  }
  for (const entry of result.periods) {
    if (!entry.actions.length) continue;
    lines.push('');
    lines.push(`### 优先动作：${entry.period}`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：数据只来自官方后台或官方接口导出，不爬取、不伪造；看板定位瓶颈、不承诺增长结果。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseBiJson(trimmed);
  return parseBiCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/bi-funnel.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: period, new_adds, active, converted, repeat',
      '阈值: 活跃率 ≥60 绿 / ≥30 黄；转化率 ≥15 绿 / ≥5 黄；复购率 ≥20 绿 / ≥8 黄（均为百分数）',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供经营周期数据 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeBi(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[bi-funnel] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
