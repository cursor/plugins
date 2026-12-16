#!/usr/bin/env node
// 企微系统集成映射检查：只做行完整度算术，不代替接口开发与验收。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['system', 'direction', 'fields', 'sync_mode', 'frequency', 'owner'];

export const BENCHMARKS = Object.freeze({ green: 85, yellow: 60 });

export const DIRECTIONS = Object.freeze(['双向', '企微→系统', '系统→企微']);

function parseRow(item, index) {
  const system = String(item.system || '').slice(0, 40).trim();
  if (!system) throw new Error(`第 ${index + 1} 条 system 为空`);
  return {
    system,
    direction: String(item.direction || '').trim(),
    fields: String(item.fields || '').slice(0, 200).trim(),
    sync_mode: String(item.sync_mode || '').slice(0, 30).trim(),
    frequency: String(item.frequency || '').slice(0, 30).trim(),
    owner: String(item.owner || '').slice(0, 40).trim(),
  };
}

export function parseIntegrationCsv(text) {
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

export function parseIntegrationJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

export function normalizeDirection(raw) {
  const value = String(raw || '').trim();
  if (value.includes('双向')) return '双向';
  if (value.includes('企微→系统') || value.includes('企微->系统') || value.includes('企微到系统')) return '企微→系统';
  if (value.includes('系统→企微') || value.includes('系统->企微') || value.includes('系统到企微')) return '系统→企微';
  return null;
}

export function analyzeIntegration(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的映射数据行');
  const links = rows.map((row) => {
    const direction = normalizeDirection(row.direction);
    const gaps = [];
    if (!direction) gaps.push('方向待确认');
    if (!row.fields) gaps.push('字段映射缺失');
    if (!row.sync_mode) gaps.push('同步方式缺失');
    if (!row.frequency) gaps.push('频率缺失');
    if (!row.owner) gaps.push('负责人缺失');
    if (direction === '双向') gaps.push('双向链路需对账与冲突处理');
    return {
      ...row,
      direction_normalized: direction,
      gaps,
      complete: direction && row.fields && row.sync_mode && row.frequency && row.owner ? true : false,
    };
  });
  const total = links.length;
  const completeCount = links.filter((row) => row.complete).length;
  const completeRate = total ? Math.round((completeCount / total) * 1000) / 10 : 0;
  let grade = 'red';
  if (completeRate >= BENCHMARKS.green) grade = 'green';
  else if (completeRate >= BENCHMARKS.yellow) grade = 'yellow';
  const actions = [];
  const unknownDir = links.filter((row) => !row.direction_normalized);
  if (unknownDir.length) actions.push(`${unknownDir.length} 条链路方向不明：先与业务确认价值，再定方向`);
  const noFreq = links.filter((row) => !row.frequency);
  if (noFreq.length) actions.push(`${noFreq.length} 条链路缺频率：按时效要求定实时或定时`);
  const noOwner = links.filter((row) => !row.owner);
  if (noOwner.length) actions.push(`${noOwner.length} 条链路无负责人：指定 IT 与业务双负责人`);
  const bothWays = links.filter((row) => row.direction_normalized === '双向');
  if (bothWays.length) actions.push(`${bothWays.length} 条双向链路：补对账与冲突处理设计（字段优先级、时间戳规则）`);
  const noFields = links.filter((row) => !row.fields);
  if (noFields.length) actions.push(`${noFields.length} 条链路缺字段映射：逐字段列来源、目标、转换与空值策略`);
  if (grade === 'green') actions.push('映射完整：双方书面确认后冻结版本，再进入开发');
  return {
    links,
    total,
    complete_count: completeCount,
    complete_rate: completeRate,
    grade,
    actions,
    notes: [
      '完整率阈值为启发式自查口径，不是企业微信官方标准。',
      '行完整 = 方向合法 且 字段、同步方式、频率、负责人全部非空；方向无法识别记「方向待确认」。',
      '集成走官方接口与官方集成能力；接口许可与限流以官方文档为准，数据范围由合规确认。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 系统集成映射检查');
  lines.push('');
  lines.push(`> 链路完整率 ${result.complete_rate}%（${result.grade}）；阈值 ≥85 绿、60–84 黄，为启发式口径。`);
  lines.push('');
  lines.push('| 系统 | 方向 | 字段 | 同步 | 频率 | 负责人 | 缺口 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const row of result.links) {
    lines.push(
      `| ${row.system} | ${row.direction_normalized || row.direction || '—'} | ${row.fields || '—'} | ${row.sync_mode || '—'} | ${row.frequency || '—'} | ${row.owner || '—'} | ${row.gaps.join('；') || '—'} |`,
    );
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 规划动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：集成走官方接口；不破解对接、不超权限同步、密钥不进代码仓库，不承诺上线结果。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseIntegrationJson(trimmed);
  return parseIntegrationCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/integration-map.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: system, direction, fields, sync_mode, frequency, owner',
      '方向: 双向 / 企微→系统 / 系统→企微（无法识别记「方向待确认」）',
      '阈值: 完整率 ≥85 绿 / 60–84 黄 / <60 红',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供集成映射 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeIntegration(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[integration-map] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
