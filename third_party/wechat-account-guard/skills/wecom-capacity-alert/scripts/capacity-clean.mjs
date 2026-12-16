#!/usr/bin/env node
// 企微客户容量分级与清理排期：只做沉默分级算术与阈值判断，不做自动清理。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['customer_id', 'last_touch_days', 'value_tag'];

export const TIERS = Object.freeze({ deep: 180, silent: 90, lowfreq: 30 });

export const BENCHMARKS = Object.freeze({ red: 40, yellow: 20 });

const TIER_LABELS = Object.freeze({
  deep: '深度沉默',
  silent: '沉默',
  lowfreq: '低频',
  active: '活跃',
});

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function normalizeTag(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (['high', '高'].includes(value)) return 'high';
  if (['mid', '中'].includes(value)) return 'mid';
  if (['low', '低'].includes(value)) return 'low';
  return 'unknown';
}

function parseRow(item, index) {
  const customerId = String(item.customer_id || '').slice(0, 60).trim();
  if (!customerId) throw new Error(`第 ${index + 1} 条 customer_id 为空`);
  const days = Number(item.last_touch_days);
  if (!isNonNegativeInt(days)) throw new Error(`第 ${index + 1} 条 last_touch_days 不是非负整数`);
  return { customer_id: customerId, last_touch_days: days, value_tag: normalizeTag(item.value_tag) };
}

export function parseCapacityCsv(text) {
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

export function parseCapacityJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

export function tierOf(days) {
  if (days >= TIERS.deep) return 'deep';
  if (days >= TIERS.silent) return 'silent';
  if (days >= TIERS.lowfreq) return 'lowfreq';
  return 'active';
}

export function gradeOf(silentRatio) {
  if (silentRatio === null || silentRatio === undefined) return 'unknown';
  if (silentRatio >= BENCHMARKS.red) return 'red';
  if (silentRatio >= BENCHMARKS.yellow) return 'yellow';
  return 'green';
}

export function analyzeCapacity(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的容量数据行');
  const customers = rows.map((row) => {
    const tier = tierOf(row.last_touch_days);
    const isSilent = tier === 'deep' || tier === 'silent';
    return {
      ...row,
      tier,
      tier_label: TIER_LABELS[tier],
      clean_candidate: isSilent && row.value_tag !== 'high' && row.value_tag !== 'unknown',
      manual_review: isSilent && row.value_tag === 'high',
      wake_candidate: tier === 'lowfreq',
    };
  });
  const total = customers.length;
  const silentCount = customers.filter((row) => row.tier === 'deep' || row.tier === 'silent').length;
  const silentRatio = Math.round((silentCount / total) * 1000) / 10;
  const grade = gradeOf(silentRatio);
  const counts = { deep: 0, silent: 0, lowfreq: 0, active: 0 };
  for (const row of customers) counts[row.tier] += 1;
  const cleanList = customers.filter((row) => row.clean_candidate);
  const reviewList = customers.filter((row) => row.manual_review);
  const wakeList = customers.filter((row) => row.wake_candidate);
  const batchSize = Math.max(1, Math.ceil(total * 0.2));
  const weeks = Math.ceil(cleanList.length / batchSize) || 0;
  const actions = [];
  if (cleanList.length) actions.push(`清理候选 ${cleanList.length} 人按每周 ≤${batchSize} 人分 ${Math.max(1, weeks)} 周排期，每批清理前人工复核`);
  if (reviewList.length) actions.push(`高价值沉默 ${reviewList.length} 人不进清理名单，先人工复核再决定唤醒或保留`);
  if (wakeList.length) actions.push(`低频 ${wakeList.length} 人排唤醒触达，权益前置，不群发骚扰`);
  if (grade === 'red') actions.push('沉默占比过高，先查承接与内容触达，再考虑清理');
  return {
    customers,
    total,
    counts,
    silent_count: silentCount,
    silent_ratio: silentRatio,
    grade,
    clean_count: cleanList.length,
    review_count: reviewList.length,
    wake_count: wakeList.length,
    actions,
    notes: [
      '沉默分级阈值（180/90/30 天）与占比阈值均为启发式自查口径，不是企业微信官方标准。',
      '清理候选 = 沉默且非高价值；高价值沉默客户必须人工复核，不自动清理。',
      '清理动作由管理员在官方后台执行，本工具只输出名单与排期建议。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 客户容量分级与清理排期');
  lines.push('');
  lines.push(`> 沉默占比 ${result.silent_ratio}%（${result.grade}）；阈值 ≥40 红、20–40 黄，为启发式口径。`);
  lines.push('');
  lines.push(`- 深度沉默（≥180 天）：${result.counts.deep} 人`);
  lines.push(`- 沉默（90–179 天）：${result.counts.silent} 人`);
  lines.push(`- 低频（30–89 天）：${result.counts.lowfreq} 人`);
  lines.push(`- 活跃（<30 天）：${result.counts.active} 人`);
  lines.push('');
  lines.push('| 客户 | 天数 | 分层 | 价值 | 处置 |');
  lines.push('| --- | --- | --- | --- | --- |');
  for (const row of result.customers) {
    const action = row.manual_review ? '人工复核' : row.clean_candidate ? '清理候选' : row.wake_candidate ? '唤醒候选' : '保持';
    lines.push(`| ${row.customer_id} | ${row.last_touch_days} | ${row.tier_label} | ${row.value_tag} | ${action} |`);
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 排期动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：清理前必须人工复核并保留恢复通道；不提供批量删除或自动清理工具。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseCapacityJson(trimmed);
  return parseCapacityCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/capacity-clean.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: customer_id, last_touch_days, value_tag',
      '分级: ≥180 深度沉默 / ≥90 沉默 / ≥30 低频 / <30 活跃（启发式）',
      '阈值: 沉默占比 ≥40 红 / 20–40 黄 / <20 绿',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供客户容量 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeCapacity(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[capacity-clean] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
