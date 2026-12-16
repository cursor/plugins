#!/usr/bin/env node
// 企微外部联系人额度测算：只做使用率算术与阈值分级，不做采购决策。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['entity', 'used', 'limit', 'monthly_adds', 'silent_recoverable'];

export const BENCHMARKS = Object.freeze({ red: 95, yellow: 80 });

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function parseRow(item, index) {
  const entity = String(item.entity || '').slice(0, 40).trim();
  if (!entity) throw new Error(`第 ${index + 1} 条 entity 为空`);
  const numeric = {};
  for (const col of REQUIRED_COLUMNS.slice(1)) {
    const value = Number(item[col]);
    if (!isNonNegativeInt(value)) throw new Error(`第 ${index + 1} 条 ${col} 不是非负整数`);
    numeric[col] = value;
  }
  return { entity, ...numeric };
}

export function parseQuotaCsv(text) {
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

export function parseQuotaJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

function pct(numerator, denominator) {
  if (!denominator) return null;
  return Math.round((numerator / denominator) * 1000) / 10;
}

export function gradeOf(usage) {
  if (usage === null || usage === undefined) return 'unknown';
  if (usage >= BENCHMARKS.red) return 'red';
  if (usage >= BENCHMARKS.yellow) return 'yellow';
  return 'green';
}

export function analyzeQuota(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的额度数据行');
  const entities = rows.map((row) => {
    const usage = pct(row.used, row.limit);
    const remaining = row.limit - row.used;
    const monthsToLimit = row.monthly_adds > 0 ? Math.max(0, Math.ceil(remaining / row.monthly_adds)) : null;
    const cleanCapacity = Math.min(row.silent_recoverable, row.used);
    const cleanUsageAfter = pct(Math.max(0, row.used - cleanCapacity), row.limit);
    const expandNeeded = row.monthly_adds > 0 && monthsToLimit !== null && monthsToLimit <= 6
      ? Math.max(0, row.monthly_adds * 12 - remaining)
      : 0;
    const grade = gradeOf(usage);
    const actions = [];
    if (grade === 'red') {
      if (cleanCapacity > 0) actions.push(`立即启动沉默清理测算：可回收 ${cleanCapacity} 个，清理后使用率降至 ${cleanUsageAfter ?? '—'}%`);
      actions.push('同步评估增购或拆分主体，测算数据交财务与负责人确认，不代做采购决策');
    } else if (grade === 'yellow') {
      actions.push(`按月排期清理：优先回收沉默客户（可回收 ${cleanCapacity} 个），保留恢复通道`);
      if (monthsToLimit !== null) actions.push(`按当前月净增 ${row.monthly_adds}，约 ${monthsToLimit} 个月后触顶，提前 2 个月启动扩容测算`);
    } else if (grade === 'green') {
      actions.push('维持月度监控使用率与月净增，触顶前 2 个月再启动扩容测算');
    }
    return {
      ...row,
      usage_pct: usage,
      remaining,
      months_to_limit: monthsToLimit,
      clean_capacity: cleanCapacity,
      clean_usage_after: cleanUsageAfter,
      expand_needed: expandNeeded,
      grade,
      actions,
    };
  });
  const known = entities.filter((entry) => entry.grade !== 'unknown');
  const overall = known.length
    ? known.some((entry) => entry.grade === 'red') ? 'red'
      : known.some((entry) => entry.grade === 'yellow') ? 'yellow' : 'green'
    : 'unknown';
  return {
    entities,
    overall,
    benchmarks: BENCHMARKS,
    notes: [
      '使用率阈值为启发式自查口径，不是企业微信官方标准。',
      '使用率 = 已用 ÷ 上限；触顶剩余月数 =（上限 − 已用）÷ 月净增；清理测算取可回收沉默数与已用数的较小值。',
      '增购费用、主体变更流程由企业与官方渠道确认，本表不代做采购决策。',
    ],
  };
}

function formatPct(value) {
  return value === null ? '—' : `${value}%`;
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 外部联系人额度测算');
  lines.push('');
  lines.push('> 使用率阈值（≥95 红、≥80 黄）为启发式自查口径，不是平台官方标准。');
  lines.push('');
  lines.push('| 主体 | 已用/上限 | 使用率 | 月净增 | 触顶剩余 | 可回收沉默 | 总体 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.entities) {
    lines.push(
      `| ${entry.entity} | ${entry.used}/${entry.limit} | ${formatPct(entry.usage_pct)} | ${entry.monthly_adds} | ${entry.months_to_limit ?? '—'} 月 | ${entry.clean_capacity} | ${entry.grade} |`,
    );
  }
  for (const entry of result.entities) {
    if (!entry.actions.length) continue;
    lines.push('');
    lines.push(`### 方案动作：${entry.entity}`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：清理客户前必须人工复核并保留恢复通道；增购与主体变更由企业自行确认，本工具不代做采购决策。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseQuotaJson(trimmed);
  return parseQuotaCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/quota-plan.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: entity, used, limit, monthly_adds, silent_recoverable（数值为非负整数）',
      '阈值: 使用率 ≥95 红 / 80–95 黄 / <80 绿；月净增为 0 时触顶剩余标记 unknown',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供额度数据 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeQuota(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[quota-plan] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
