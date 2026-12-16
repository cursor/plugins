#!/usr/bin/env node
// 企微 AI 客服知识库体检：只做完整率与超期算术，不做答案质量评分。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['question', 'answer', 'owner', 'review_date'];

export const BENCHMARKS = Object.freeze({ green: 85, yellow: 60 });

export const STALE_DAYS = 90;

function parseRow(item, index) {
  const question = String(item.question || '').slice(0, 120).trim();
  if (!question) throw new Error(`第 ${index + 1} 条 question 为空`);
  return {
    question,
    answer: String(item.answer || '').slice(0, 300).trim(),
    owner: String(item.owner || '').slice(0, 40).trim(),
    review_date: String(item.review_date || '').trim(),
  };
}

export function parseFaqCsv(text) {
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

export function parseFaqJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

function startOfDay(dateStr) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || '').trim());
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return null;
  return date;
}

export function staleDaysOf(reviewDate, todayStr) {
  const review = startOfDay(reviewDate);
  const today = startOfDay(todayStr);
  if (!review || !today) return null;
  return Math.floor((today.getTime() - review.getTime()) / 86400000);
}

export function analyzeFaq(rows, todayStr) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的问答数据行');
  const today = startOfDay(todayStr);
  if (!today) throw new Error('today 参数需要 YYYY-MM-DD 格式');
  const dupMap = new Map();
  for (const row of rows) dupMap.set(row.question, (dupMap.get(row.question) || 0) + 1);
  const entries = rows.map((row) => {
    const gaps = [];
    if (!row.answer) gaps.push('答案缺失');
    if (!row.owner) gaps.push('负责人缺失');
    const age = staleDaysOf(row.review_date, todayStr);
    let stale = false;
    if (age === null) {
      gaps.push('复核日期待补');
    } else if (age > STALE_DAYS) {
      stale = true;
      gaps.push(`复核超期 ${age} 天`);
    }
    const duplicate = (dupMap.get(row.question) || 0) > 1;
    if (duplicate) gaps.push('问题重复');
    return {
      ...row,
      review_age_days: age,
      stale,
      duplicate,
      gaps,
      complete: Boolean(row.answer) && Boolean(row.owner),
    };
  });
  const total = entries.length;
  const completeCount = entries.filter((row) => row.complete).length;
  const completeRate = Math.round((completeCount / total) * 1000) / 10;
  let grade = 'red';
  if (completeRate >= BENCHMARKS.green) grade = 'green';
  else if (completeRate >= BENCHMARKS.yellow) grade = 'yellow';
  const staleList = entries.filter((row) => row.stale);
  const noAnswer = entries.filter((row) => !row.answer);
  const dupList = [...dupMap.entries()].filter(([, count]) => count > 1);
  const actions = [];
  if (noAnswer.length) actions.push(`${noAnswer.length} 条问答缺答案：按「价格效果售后类答案由业务确认后上线」规则补齐`);
  const noOwner = entries.filter((row) => !row.owner);
  if (noOwner.length) actions.push(`${noOwner.length} 条问答缺负责人：指定知识条目 Owner，变更走审批`);
  if (staleList.length) actions.push(`${staleList.length} 条问答复核超 90 天：按季度复核机制更新答案与置信度阈值`);
  if (dupList.length) actions.push(`${dupList.length} 组问题重复：合并同类问题，保留标准问法并加同义词`);
  if (grade === 'green') actions.push('知识库健康：保持季度复核与上线前评测（评测集≥50 问）');
  return {
    entries,
    today: todayStr,
    total,
    complete_count: completeCount,
    complete_rate: completeRate,
    grade,
    stale_count: staleList.length,
    duplicate_groups: dupList.length,
    actions,
    notes: [
      '完整率阈值为启发式自查口径，不是企业微信官方标准。',
      '条目完整 = 答案与负责人齐备；超期 = 复核日期距今超过 90 天；重复 = 问题文本完全相同。',
      '价格、效果、售后类答案由业务确认后上线，本工具不做答案质量评分。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## AI 客服知识库体检');
  lines.push('');
  lines.push(`> 截至 ${result.today}：完整率 ${result.complete_rate}%（${result.grade}）；超期 ${result.stale_count} 条、重复 ${result.duplicate_groups} 组。`);
  lines.push('');
  lines.push('| 问题 | 答案 | 负责人 | 复核日期 | 缺口 |');
  lines.push('| --- | --- | --- | --- | --- |');
  for (const row of result.entries) {
    lines.push(
      `| ${row.question} | ${row.answer ? '已配置' : '缺失'} | ${row.owner || '—'} | ${row.review_date || '—'} | ${row.gaps.join('；') || '—'} |`,
    );
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 整改动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：价格、效果、售后类答案由业务确认后上线；本工具不做答案质量评分，不替代知识库系统。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseFaqJson(trimmed);
  return parseFaqCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/faq-audit.mjs --input <csv|json> [--today YYYY-MM-DD] [--out report.md] [--json]',
      '',
      'CSV 必填列: question, answer, owner, review_date',
      '完整 = 答案 + 负责人齐备；超期 = 复核日期距今 >90 天；阈值 ≥85 绿 / 60–84 黄 / <60 红',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供知识库问答 CSV 或 JSON 文件');
  const today = String(flags.today || new Date().toISOString().slice(0, 10));
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeFaq(rows, today);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[faq-audit] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
