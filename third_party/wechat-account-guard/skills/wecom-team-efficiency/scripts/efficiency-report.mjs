#!/usr/bin/env node
// 企微团队效率评分：只做响应、跟进、质量的加权算术；成交数仅参考不进评分。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['staff', 'response_minutes', 'followups', 'quality_score', 'deals'];

export const BENCHMARKS = Object.freeze({ green: 85, yellow: 60 });

export const WEIGHTS = Object.freeze({ response: 0.5, followups: 0.25, quality: 0.25 });

export const WEAK_RESPONSE_MINUTES = 60;

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function parseRow(item, index) {
  const staff = String(item.staff || '').slice(0, 40).trim();
  if (!staff) throw new Error(`第 ${index + 1} 条 staff 为空`);
  const numeric = {};
  for (const col of REQUIRED_COLUMNS.slice(1)) {
    const value = Number(item[col]);
    if (!isNonNegativeInt(value)) throw new Error(`第 ${index + 1} 条 ${col} 不是非负整数`);
    numeric[col] = value;
  }
  if (numeric.quality_score > 100) throw new Error(`第 ${index + 1} 条 quality_score 超出 0–100`);
  return { staff, ...numeric };
}

export function parseEfficiencyCsv(text) {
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

export function parseEfficiencyJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

export function responseScoreOf(minutes) {
  return Math.max(0, 100 - Math.max(0, minutes - 30) * 2);
}

export function followupScoreOf(followups) {
  return Math.min(100, followups * 10);
}

export function compositeOf(responseMinutes, followups, quality) {
  const raw = responseScoreOf(responseMinutes) * WEIGHTS.response
    + followupScoreOf(followups) * WEIGHTS.followups
    + quality * WEIGHTS.quality;
  return Math.round(raw * 10) / 10;
}

export function gradeOf(score) {
  if (score >= BENCHMARKS.green) return 'green';
  if (score >= BENCHMARKS.yellow) return 'yellow';
  return 'red';
}

export function analyzeEfficiency(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的成员数据行');
  const members = rows.map((row) => {
    const composite = compositeOf(row.response_minutes, row.followups, row.quality_score);
    return {
      ...row,
      response_score: responseScoreOf(row.response_minutes),
      followup_score: followupScoreOf(row.followups),
      composite,
      grade: gradeOf(composite),
      weak_response: row.response_minutes > WEAK_RESPONSE_MINUTES,
    };
  });
  members.sort((a, b) => b.composite - a.composite);
  const avg = (key) => Math.round((members.reduce((sum, row) => sum + row[key], 0) / members.length) * 10) / 10;
  const team = {
    avg_response_minutes: avg('response_minutes'),
    avg_followups: avg('followups'),
    avg_quality: avg('quality_score'),
    avg_composite: avg('composite'),
  };
  const weakList = members.filter((row) => row.weak_response);
  let overall = 'green';
  if (team.avg_composite < BENCHMARKS.yellow) overall = 'red';
  else if (team.avg_composite < BENCHMARKS.green || weakList.length) overall = 'yellow';
  const actions = [];
  if (weakList.length) actions.push(`${weakList.length} 人响应超 ${WEAK_RESPONSE_MINUTES} 分钟：排查班次与话术模板，先支援后考核`);
  const lowFollow = members.filter((row) => row.followup_score < 50);
  if (lowFollow.length) actions.push(`${lowFollow.length} 人跟进量偏低：核对客户分配是否失衡，先调分配再看动作`);
  const lowQuality = members.filter((row) => row.quality_score < 70);
  if (lowQuality.length) actions.push(`${lowQuality.length} 人质量分偏低：安排话术培训与抽检陪跑`);
  if (overall === 'green') actions.push('团队效率健康：月度复盘趋势，避免唯指标论');
  return {
    members,
    team,
    weak_count: weakList.length,
    overall,
    actions,
    notes: [
      '响应阈值（30/60 分钟）与评分权重为启发式自查口径，不是企业微信官方标准，也不是绩效制度。',
      '综合分 = 响应分 × 50% + 跟进分 × 25% + 质量分 × 25%；成交数仅展示，不进评分。',
      '数据只来自官方后台或自有系统导出；分析供管理参考，绩效结论由主管与 HR 确认。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 团队效率评分卡');
  lines.push('');
  lines.push(`> 团队均值：响应 ${result.team.avg_response_minutes} 分钟、跟进 ${result.team.avg_followups}、质量 ${result.team.avg_quality}、综合 ${result.team.avg_composite}（${result.overall}）。`);
  lines.push('');
  lines.push('| 成员 | 响应分钟 | 响应分 | 跟进 | 跟进分 | 质量 | 综合分 | 分级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const member of result.members) {
    lines.push(
      `| ${member.staff} | ${member.response_minutes} | ${member.response_score} | ${member.followups} | ${member.followup_score} | ${member.quality_score} | ${member.composite} | ${member.grade} |`,
    );
  }
  lines.push('');
  lines.push(`> 薄弱名单（响应 >${WEAK_RESPONSE_MINUTES} 分钟）：${result.weak_count ? result.members.filter((m) => m.weak_response).map((m) => m.staff).join('、') : '无'}`);
  lines.push(`> 成交数（仅参考）：${result.members.map((m) => `${m.staff} ${m.deals}`).join('、')}`);
  if (result.actions.length) {
    lines.push('');
    lines.push('### 管理动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：只做团队级运营分析；不读聊天内容、不做个人行为监控，绩效结论由主管与 HR 确认。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseEfficiencyJson(trimmed);
  return parseEfficiencyCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/efficiency-report.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: staff, response_minutes, followups, quality_score, deals（数值为非负整数，质量分 0–100）',
      '评分: 响应分 = 100 − max(0, 响应−30)×2；跟进分 = min(100, 跟进×10)；综合 ≥85 绿 / ≥60 黄',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供团队效率 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeEfficiency(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[efficiency-report] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
