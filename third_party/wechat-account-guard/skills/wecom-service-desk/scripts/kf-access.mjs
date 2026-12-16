#!/usr/bin/env node
// 企微微信客服接入自查：只做入口配置完整度算术，不做分流引擎。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['entry_name', 'entry_type', 'owner_staff', 'queue_rule', 'transfer_rule'];

export const BENCHMARKS = Object.freeze({ green: 85, yellow: 60 });

export const KNOWN_TYPES = Object.freeze(['视频号', '小程序', '公众号', '网页', 'APP']);

function parseRow(item, index) {
  const entryName = String(item.entry_name || '').slice(0, 60).trim();
  if (!entryName) throw new Error(`第 ${index + 1} 条 entry_name 为空`);
  return {
    entry_name: entryName,
    entry_type: String(item.entry_type || '').slice(0, 30).trim(),
    owner_staff: String(item.owner_staff || '').slice(0, 40).trim(),
    queue_rule: String(item.queue_rule || '').slice(0, 120).trim(),
    transfer_rule: String(item.transfer_rule || '').slice(0, 120).trim(),
  };
}

export function parseKfCsv(text) {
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

export function parseKfJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

export function analyzeKf(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的入口数据行');
  const entries = rows.map((row) => {
    const gaps = [];
    if (!row.owner_staff) gaps.push('负责客服未指定');
    if (!row.queue_rule) gaps.push('排队规则缺失');
    if (!row.transfer_rule) gaps.push('转人工规则缺失');
    const typeKnown = KNOWN_TYPES.includes(row.entry_type);
    if (!typeKnown) gaps.push('入口类型待标注');
    return {
      ...row,
      gaps,
      passed: !row.owner_staff || !row.queue_rule || !row.transfer_rule ? false : true,
    };
  });
  const total = entries.length;
  const passedCount = entries.filter((row) => row.passed).length;
  const passRate = Math.round((passedCount / total) * 1000) / 10;
  let grade = 'red';
  if (passRate >= BENCHMARKS.green) grade = 'green';
  else if (passRate >= BENCHMARKS.yellow) grade = 'yellow';
  const actions = [];
  const noOwner = entries.filter((row) => !row.owner_staff);
  if (noOwner.length) actions.push(`${noOwner.length} 个入口未指定客服：按服务分工指派接待组与兜底人`);
  const noQueue = entries.filter((row) => !row.queue_rule);
  if (noQueue.length) actions.push(`${noQueue.length} 个入口缺排队规则：写清排队提示与超时话术，避免客户干等`);
  const noTransfer = entries.filter((row) => !row.transfer_rule);
  if (noTransfer.length) actions.push(`${noTransfer.length} 个入口缺转人工规则：定「两轮未解决转人工」类触发条件与时段兜底`);
  const unknownType = entries.filter((row) => !KNOWN_TYPES.includes(row.entry_type));
  if (unknownType.length) actions.push(`${unknownType.length} 个入口类型待标注：补入口类型，便于按渠道复盘接待量`);
  if (grade === 'green') actions.push('接入配置完整：保持周度看首响时长与转人工率');
  return {
    entries,
    total,
    passed_count: passedCount,
    pass_rate: passRate,
    grade,
    actions,
    notes: [
      '合格率阈值为启发式自查口径，不是企业微信官方标准。',
      '行合格 = 负责客服、排队规则、转人工规则三项齐备；入口类型无法识别仅记提示。',
      '对外话术与承诺由客服主管确认，本工具不改变客服系统配置。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 微信客服接入自查');
  lines.push('');
  lines.push(`> 配置合格率 ${result.pass_rate}%（${result.grade}）；阈值 ≥85 绿、60–84 黄，为启发式口径。`);
  lines.push('');
  lines.push('| 入口 | 类型 | 负责客服 | 排队规则 | 转人工规则 | 缺口 |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  for (const row of result.entries) {
    lines.push(
      `| ${row.entry_name} | ${row.entry_type || '—'} | ${row.owner_staff || '—'} | ${row.queue_rule || '—'} | ${row.transfer_rule || '—'} | ${row.gaps.join('；') || '—'} |`,
    );
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 补齐动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：对外话术与承诺由客服主管确认；本工具只做配置自查，不改变客服系统。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseKfJson(trimmed);
  return parseKfCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/kf-access.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: entry_name, entry_type, owner_staff, queue_rule, transfer_rule',
      '合格 = 负责客服 + 排队规则 + 转人工规则齐备；阈值 ≥85 绿 / 60–84 黄 / <60 红',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供客服入口清单 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeKf(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[kf-access] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
