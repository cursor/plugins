#!/usr/bin/env node
// 企微欢迎语与首触自查：只做合格率算术与阈值分级，不做主观文案评分。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['channel', 'intent', 'welcome_mode', 'first_step', 'cta'];

export const BENCHMARKS = Object.freeze({ green: 85, yellow: 60 });

const MODE_LABELS = Object.freeze({
  channel: '分渠道',
  uniform: '统一',
  none: '无欢迎语',
  unknown: '待确认',
});

function normalizeMode(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (!value) return 'none';
  if (['分渠道', '渠道', 'channel'].includes(value)) return 'channel';
  if (['统一', '一刀切', 'uniform'].includes(value)) return 'uniform';
  if (['无', 'none', '未配置'].includes(value)) return 'none';
  return 'unknown';
}

function parseRow(item, index) {
  const channel = String(item.channel || '').slice(0, 40).trim();
  if (!channel) throw new Error(`第 ${index + 1} 条 channel 为空`);
  return {
    channel,
    intent: String(item.intent || '').slice(0, 40).trim(),
    welcome_mode: normalizeMode(item.welcome_mode),
    first_step: String(item.first_step || '').slice(0, 120).trim(),
    cta: String(item.cta || '').slice(0, 120).trim(),
  };
}

export function parseWelcomeCsv(text) {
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

export function parseWelcomeJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

export function analyzeWelcome(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的渠道数据行');
  const channels = rows.map((row) => {
    const gaps = [];
    if (row.welcome_mode === 'none') gaps.push('欢迎语缺失');
    if (row.welcome_mode === 'uniform') gaps.push('统一欢迎语未按渠道区分');
    if (row.welcome_mode === 'unknown') gaps.push('欢迎语模式待确认');
    if (!row.first_step) gaps.push('首触动作缺失');
    if (!row.cta) gaps.push('行动号召缺失');
    const passed = row.welcome_mode === 'channel' && Boolean(row.first_step) && Boolean(row.cta);
    return {
      ...row,
      mode_label: MODE_LABELS[row.welcome_mode],
      gaps,
      passed,
    };
  });
  const total = channels.length;
  const passedCount = channels.filter((row) => row.passed).length;
  const passRate = Math.round((passedCount / total) * 1000) / 10;
  let grade = 'red';
  if (passRate >= BENCHMARKS.green) grade = 'green';
  else if (passRate >= BENCHMARKS.yellow) grade = 'yellow';
  const uniformCount = channels.filter((row) => row.welcome_mode === 'uniform').length;
  const noneCount = channels.filter((row) => row.welcome_mode === 'none').length;
  const actions = [];
  if (noneCount) actions.push(`${noneCount} 个渠道欢迎语缺失：按渠道意图补分渠道欢迎语，首问带开放式问题`);
  if (uniformCount) actions.push(`${uniformCount} 个渠道用统一欢迎语：按「渠道 × 意图」拆分版本，先覆盖前两大来源渠道`);
  const missingFirstStep = channels.filter((row) => !row.first_step);
  if (missingFirstStep.length) actions.push(`${missingFirstStep.length} 个渠道缺首触动作：明确添加后第一句与开口钩子`);
  const missingCta = channels.filter((row) => !row.cta);
  if (missingCta.length) actions.push(`${missingCta.length} 个渠道缺行动号召：给低门槛动作（回复关键词、领取权益）`);
  if (grade === 'green') actions.push('分渠道覆盖完整：保持月度复盘开口率与首响时效');
  return {
    channels,
    total,
    passed_count: passedCount,
    pass_rate: passRate,
    grade,
    uniform_count: uniformCount,
    none_count: noneCount,
    actions,
    notes: [
      '合格率阈值为启发式自查口径，不是企业微信官方标准。',
      '行合格 = 欢迎语为分渠道 且 首触动作与行动号召均非空；统一模式记警告，无或空记缺口。',
      '欢迎语上线前由运营确认，不承诺开口率提升幅度。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 欢迎语与首触自查');
  lines.push('');
  lines.push(`> 合格率 ${result.pass_rate}%（${result.grade}）；阈值 ≥85 绿、60–84 黄，为启发式口径。`);
  lines.push('');
  lines.push('| 渠道 | 意图 | 欢迎语模式 | 首触动作 | 行动号召 | 缺口 |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  for (const row of result.channels) {
    lines.push(
      `| ${row.channel} | ${row.intent || '—'} | ${row.mode_label} | ${row.first_step || '—'} | ${row.cta || '—'} | ${row.gaps.join('；') || '—'} |`,
    );
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 补齐动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：欢迎语上线前由运营确认；不承诺开口率提升幅度，不提供自动加客或外挂工具。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseWelcomeJson(trimmed);
  return parseWelcomeCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/welcome-audit.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: channel, intent, welcome_mode, first_step, cta',
      '合格 = 分渠道欢迎语 + 首触动作 + 行动号召齐备；阈值 ≥85 绿 / 60–84 黄 / <60 红',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供渠道欢迎语 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeWelcome(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[welcome-audit] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
