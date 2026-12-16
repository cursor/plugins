#!/usr/bin/env node
// 素材库体检：只做热度/新鲜度分级、风险标记与治理建议，不群发素材、不批量修改。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['item_code', 'type', 'last_used_days', 'use_count', 'has_label', 'owner'];
export const TYPES = ['script', 'image', 'faq', 'doc'];
export const BOOLS = ['yes', 'no'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,6}$/;

export function heatGrade(count) {
  if (count === 0) return 'unused';
  if (count >= 10) return 'high';
  return 'normal';
}

export function freshnessGrade(days) {
  if (days <= 30) return 'fresh';
  if (days <= 90) return 'cold';
  return 'expired';
}

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.freshness === 'expired') risks.push('素材过期');
  if (entry.heat === 'unused') risks.push('零复用');
  if (entry.has_label === 'no') risks.push('未打标');
  return risks;
}

export function priorityOf(entry) {
  if (entry.freshness === 'expired' && entry.use_count > 0) return 'P0';
  if (entry.risks.length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.freshness === 'expired') actions.push('先在库内下架或更新该素材，再通知引用人替换，最后核对引用点');
  if (entry.heat === 'unused') actions.push('问负责人为何未复用：场景变了、质量差还是没人知道；连续两季度零复用归档');
  if (entry.has_label === 'no') actions.push('补齐类型/场景/产品三类标签，总数不超过 3 个');
  if (!actions.length) actions.push('维持现状，纳入每月热度盘点');
  return actions;
}

function parseInt0(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!INT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为 0–999999 的整数`);
  return Number(text);
}

function normalizeCode(value, index, col) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 ${col} 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 ${col} 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 ${col} 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const item_code = normalizeCode(row.item_code, index, 'item_code');
  const type = String(row.type || '').trim().toLowerCase();
  if (!TYPES.includes(type)) throw new Error(`第 ${index} 行 type 必须是 ${TYPES.join('/')} 之一`);
  const last_used_days = parseInt0(row.last_used_days, index, 'last_used_days');
  const use_count = parseInt0(row.use_count, index, 'use_count');
  const has_label = String(row.has_label || '').trim().toLowerCase();
  if (!BOOLS.includes(has_label)) throw new Error(`第 ${index} 行 has_label 必须是 yes/no`);
  const owner = normalizeCode(row.owner, index, 'owner');
  return { item_code, type, last_used_days, use_count, has_label, owner };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.item_code)) dup.add(row.item_code);
    seen.add(row.item_code);
  }
  if (dup.size) throw new Error(`item_code 重复，一条素材一行：${[...dup].join(', ')}`);
}

export function parseLibraryCsv(text) {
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

export function parseLibraryJson(text) {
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

export function analyzeLibrary(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const heat = heatGrade(entry.use_count);
    const freshness = freshnessGrade(entry.last_used_days);
    const withGrades = { ...entry, heat, freshness };
    const risks = riskTypesOf(withGrades);
    const completed = { ...withGrades, risks };
    const priority = priorityOf(completed);
    return { ...completed, priority, actions: actionsFor(completed) };
  });
  const count = (fn) => items.filter(fn).length;
  return {
    items,
    summary: {
      total: items.length,
      fresh_count: count((i) => i.freshness === 'fresh'),
      cold_count: count((i) => i.freshness === 'cold'),
      expired_count: count((i) => i.freshness === 'expired'),
      high_count: count((i) => i.heat === 'high'),
      normal_count: count((i) => i.heat === 'normal'),
      unused_count: count((i) => i.heat === 'unused'),
      unlabeled_count: count((i) => i.has_label === 'no'),
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      '热度：使用次数 ≥10 高频、1–9 常规、0 零复用；新鲜度：≤30 天在用、31–90 天冷置、>90 天过期。',
      '过期且使用次数 >0 的素材为 P0（过期内容仍被引用）；其余命中风险为 P1。',
      '结果是按台账数据的确定性计算，不是平台官方状态；不群发素材、不批量修改。',
    ],
  };
}

const HEAT_LABEL = { high: '高频', normal: '常规', unused: '零复用' };
const FRESH_LABEL = { fresh: '在用', cold: '冷置', expired: '过期' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微素材库体检报告');
  lines.push('');
  lines.push('> 热度与新鲜度按台账数据计算；过期素材先下架或更新，再替换引用。');
  lines.push('');
  lines.push('| 素材代号 | 类型 | 上次使用 | 热度 | 新鲜度 | 已打标 | 负责人 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    lines.push(`| ${entry.item_code} | ${entry.type} | ${entry.last_used_days} 天前 | ${HEAT_LABEL[entry.heat]}（${entry.use_count} 次） | ${FRESH_LABEL[entry.freshness]} | ${entry.has_label} | ${entry.owner} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  lines.push('');
  lines.push(`汇总：${result.summary.total} 条素材；在用 ${result.summary.fresh_count} / 冷置 ${result.summary.cold_count} / 过期 ${result.summary.expired_count}；高频 ${result.summary.high_count} / 常规 ${result.summary.normal_count} / 零复用 ${result.summary.unused_count}；未打标 ${result.summary.unlabeled_count} 条；P0 ${result.summary.p0_count} / P1 ${result.summary.p1_count} / P2 ${result.summary.p2_count}。`);
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.item_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不自动群发素材、不抓取他人内容、不批量修改素材、不使用未授权图片；涉及版权与个人信息处理时，应遵守适用法规。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseLibraryJson(trimmed);
  return parseLibraryCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/library-index.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: item_code, type, last_used_days, use_count, has_label, owner',
      'type: script / image / faq / doc；has_label: yes / no',
      '分级: 热度 ≥10 高频 / 1–9 常规 / 0 零复用；新鲜度 ≤30 在用 / 31–90 冷置 / >90 过期',
      'P0: 过期且使用次数 >0（过期内容仍被引用）',
      '只做确定性分级与治理建议，不群发素材、不批量修改，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供素材台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeLibrary(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[library-index] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
