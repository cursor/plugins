#!/usr/bin/env node
// 企微电子证据编目检查：只做三要素完整率算术与目录排序；不伪造不篡改证据。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['item_id', 'evidence_type', 'source_system', 'collected_date', 'hash', 'description'];

export const BENCHMARKS = Object.freeze({ green: 85, yellow: 60 });

function parseRow(item, index) {
  const itemId = String(item.item_id || '').slice(0, 40).trim();
  if (!itemId) throw new Error(`第 ${index + 1} 条 item_id 为空`);
  return {
    item_id: itemId,
    evidence_type: String(item.evidence_type || '').slice(0, 40).trim(),
    source_system: String(item.source_system || '').slice(0, 60).trim(),
    collected_date: String(item.collected_date || '').trim(),
    hash: String(item.hash || '').slice(0, 80).trim(),
    description: String(item.description || '').slice(0, 200).trim(),
  };
}

export function parseEvidenceCsv(text) {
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

export function parseEvidenceJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

function validDate(dateStr) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || '').trim());
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return null;
  return date;
}

export function analyzeEvidence(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的证据数据行');
  const dupMap = new Map();
  for (const row of rows) dupMap.set(row.item_id, (dupMap.get(row.item_id) || 0) + 1);
  const items = rows.map((row) => {
    const gaps = [];
    if (!row.source_system) gaps.push('来源未登记');
    const dateOk = validDate(row.collected_date);
    if (!dateOk) gaps.push('时间待补');
    if (!row.hash) gaps.push('哈希缺失');
    if ((dupMap.get(row.item_id) || 0) > 1) gaps.push('编号重复');
    if (!row.evidence_type) gaps.push('类型待标注');
    const complete = Boolean(row.source_system) && Boolean(dateOk) && Boolean(row.hash);
    return {
      ...row,
      gaps,
      complete,
      sort_date: dateOk ? dateOk.getTime() : Number.MAX_SAFE_INTEGER,
    };
  });
  const timeline = [...items].sort((a, b) => a.sort_date - b.sort_date || a.item_id.localeCompare(b.item_id));
  const total = items.length;
  const completeCount = items.filter((row) => row.complete).length;
  const completeRate = total ? Math.round((completeCount / total) * 1000) / 10 : 0;
  let grade = 'red';
  if (completeRate >= BENCHMARKS.green) grade = 'green';
  else if (completeRate >= BENCHMARKS.yellow) grade = 'yellow';
  const actions = [];
  const noHash = items.filter((row) => !row.hash);
  if (noHash.length) actions.push(`${noHash.length} 件证据缺哈希：固定时补算 SHA-256 并记录计算时间`);
  const noSource = items.filter((row) => !row.source_system);
  if (noSource.length) actions.push(`${noSource.length} 件证据来源未登记：回溯补记来源系统与经办人`);
  const noDate = items.filter((row) => !validDate(row.collected_date));
  if (noDate.length) actions.push(`${noDate.length} 件证据时间待补：核对采集日期后更新目录`);
  const dups = [...dupMap.entries()].filter(([, count]) => count > 1);
  if (dups.length) actions.push(`${dups.length} 组编号重复：重新编号并同步更新目录`);
  const noType = items.filter((row) => !row.evidence_type);
  if (noType.length) actions.push(`${noType.length} 件证据类型待标注：补类型（会话记录/文件/截图等）`);
  if (grade === 'green') actions.push('完整率达标：按时间线组装证据包与说明文书，对外提交由法务确认');
  return {
    items,
    timeline,
    total,
    complete_count: completeCount,
    complete_rate: completeRate,
    grade,
    duplicate_groups: dups.length,
    actions,
    notes: [
      '完整率阈值为启发式自查口径；证据效力认定以司法机关与监管要求为准。',
      '完整件 = 来源、日期、哈希三要素齐全；重复 item_id 记「编号重复」；目录按采集日期升序。',
      '取证基于企业自有记录与官方能力；不伪造不篡改证据，不构成法律意见，对外提交由法务确认。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 证据包编目检查');
  lines.push('');
  lines.push(`> 完整率 ${result.complete_rate}%（${result.grade}）；共 ${result.total} 件，完整 ${result.complete_count} 件。`);
  lines.push('');
  lines.push('### 证据时间线目录');
  lines.push('');
  lines.push('| 日期 | 编号 | 类型 | 来源 | 哈希 | 说明 | 缺口 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const row of result.timeline) {
    lines.push(
      `| ${row.collected_date || '—'} | ${row.item_id} | ${row.evidence_type || '—'} | ${row.source_system || '—'} | ${row.hash ? '已记录' : '缺失'} | ${row.description || '—'} | ${row.gaps.join('；') || '—'} |`,
    );
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 补齐动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不伪造不篡改证据、不选择性删减；不构成法律意见，对外提交由法务确认。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseEvidenceJson(trimmed);
  return parseEvidenceCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/evidence-pack.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: item_id, evidence_type, source_system, collected_date, hash, description',
      '完整件 = 来源 + 日期 + 哈希三要素齐全；完整率 ≥85 绿 / ≥60 黄 / 否则红',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供证据清单 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeEvidence(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[evidence-pack] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
