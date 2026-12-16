#!/usr/bin/env node
// 服务评分卡：只做四维评分、评级与改进建议，不监控聊天、不计算提成金额、不自动扣罚。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['member_code', 'order_count', 'target_orders', 'avg_response_minutes', 'csat_score', 'complaint_count'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,6}$/;
const DEC_RE = /^\d{1,3}(\.\d{1,1})?$/;

export function speedScore(minutes) {
  if (minutes <= 5) return 100;
  if (minutes <= 15) return 80;
  return 60;
}

export function satScore(csat) {
  if (csat >= 4.8) return 100;
  if (csat >= 4.5) return 90;
  if (csat >= 4.0) return 80;
  return 60;
}

export function complaintScore(count) {
  if (count === 0) return 100;
  if (count === 1) return 80;
  return 60;
}

export function volumeScore(orderCount, target) {
  const ratio = orderCount / target;
  if (ratio >= 1) return 100;
  if (ratio >= 0.8) return 80;
  return 60;
}

export function gradeOf(score) {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  return 'D';
}

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.complaint_count >= 2) risks.push('投诉集中');
  if (entry.avg_response_minutes > 15) risks.push('时效偏慢');
  if (entry.csat_score < 4.5) risks.push('满意度偏低');
  if (entry.order_count / entry.target_orders < 0.8) risks.push('未达目标');
  return risks;
}

export function priorityOf(entry) {
  if (entry.complaint_count >= 2) return 'P0';
  if (entry.risks.length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.complaint_count >= 2) actions.push('当周专项复盘投诉会话，先查流程原因再定个人改进');
  if (entry.avg_response_minutes > 15) actions.push('优化首响：快捷回复、排班与提醒，下周复测时效');
  if (entry.csat_score < 4.5) actions.push('每周抽 5 个低分会话复盘，统一服务口径');
  if (entry.order_count < entry.target_orders) actions.push('对齐目标与排班，必要时调整目标并书面确认');
  if (!actions.length) actions.push('维持现有节奏，纳入下周复盘');
  return actions;
}

function parseInt0(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!INT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为 0–999999 的整数`);
  return Number(text);
}

function parseDec(value, index, col, max) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!DEC_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为非负数字，最多一位小数`);
  const num = Number(text);
  if (num > max) throw new Error(`第 ${index} 行 ${col} 超出上限 ${max}`);
  return num;
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 member_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 member_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 member_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const member_code = normalizeCode(row.member_code, index);
  const order_count = parseInt0(row.order_count, index, 'order_count');
  const target_orders = parseInt0(row.target_orders, index, 'target_orders');
  if (target_orders === 0) throw new Error(`第 ${index} 行 target_orders 必须大于 0`);
  const avg_response_minutes = parseDec(row.avg_response_minutes, index, 'avg_response_minutes', 999.9);
  const csat_score = parseDec(row.csat_score, index, 'csat_score', 5);
  if (csat_score > 5) throw new Error(`第 ${index} 行 csat_score 需在 0–5 之间`);
  const complaint_count = parseInt0(row.complaint_count, index, 'complaint_count');
  return { member_code, order_count, target_orders, avg_response_minutes, csat_score, complaint_count };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.member_code)) dup.add(row.member_code);
    seen.add(row.member_code);
  }
  if (dup.size) throw new Error(`member_code 重复，一人一行一个考核周期：${[...dup].join(', ')}`);
}

export function parseScorecardCsv(text) {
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

export function parseScorecardJson(text) {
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

export function analyzeScorecard(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const members = rows.map((entry) => {
    const speed = speedScore(entry.avg_response_minutes);
    const sat = satScore(entry.csat_score);
    const complaint = complaintScore(entry.complaint_count);
    const volume = volumeScore(entry.order_count, entry.target_orders);
    const score = Math.round((speed + sat + complaint + volume) / 4);
    const grade = gradeOf(score);
    const withDerived = { ...entry, speed, sat, complaint, volume, score, grade };
    const risks = riskTypesOf(withDerived);
    const completed = { ...withDerived, risks };
    const priority = priorityOf(completed);
    return { ...completed, priority, actions: actionsFor(completed) };
  });
  const count = (fn) => members.filter(fn).length;
  const avgScore = members.reduce((sum, m) => sum + m.score, 0) / members.length;
  return {
    members,
    summary: {
      total: members.length,
      grade_a: count((m) => m.grade === 'A'),
      grade_b: count((m) => m.grade === 'B'),
      grade_c: count((m) => m.grade === 'C'),
      grade_d: count((m) => m.grade === 'D'),
      avg_score: Math.round(avgScore * 10) / 10,
      complaint_total: members.reduce((sum, m) => sum + m.complaint_count, 0),
      p0_count: count((m) => m.priority === 'P0'),
      p1_count: count((m) => m.priority === 'P1'),
      p2_count: count((m) => m.priority === 'P2'),
    },
    notes: [
      '时效 ≤5 分钟 100 分、≤15 分钟 80 分；满意度 ≥4.8 100 分、≥4.5 90 分、≥4.0 80 分；投诉 0 次 100 分；量达标 100 分、≥80% 80 分。',
      '综合评分 = 四维平均；评级 A ≥90 / B ≥80 / C ≥70 / D <70；投诉 ≥2 次为 P0。',
      '脚本只算评分数据，不计算提成金额；提成比例按企业薪酬制度执行。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微团队服务评分卡');
  lines.push('');
  lines.push('> 四维评分按台账数据计算；提成金额与比例由企业薪酬制度决定，脚本不计算。');
  lines.push('');
  lines.push('| 成员代号 | 接单/目标 | 时效min | CSAT | 投诉 | 时效分 | 满意分 | 投诉分 | 量分 | 综合 | 评级 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.members) {
    lines.push(`| ${entry.member_code} | ${entry.order_count}/${entry.target_orders} | ${entry.avg_response_minutes} | ${entry.csat_score} | ${entry.complaint_count} | ${entry.speed} | ${entry.sat} | ${entry.complaint} | ${entry.volume} | ${entry.score} | ${entry.grade} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  lines.push('');
  lines.push(`汇总：${result.summary.total} 人；A ${result.summary.grade_a} / B ${result.summary.grade_b} / C ${result.summary.grade_c} / D ${result.summary.grade_d}；平均分 ${result.summary.avg_score}；投诉合计 ${result.summary.complaint_total} 次；P0 ${result.summary.p0_count} / P1 ${result.summary.p1_count} / P2 ${result.summary.p2_count}。`);
  for (const entry of result.members.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.member_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不监控员工聊天或设备、不自动扣罚、不替代薪酬制度；评分争议按申诉流程复核。涉及劳动争议时应咨询专业人士。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseScorecardJson(trimmed);
  return parseScorecardCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/scorecard.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: member_code, order_count, target_orders, avg_response_minutes, csat_score, complaint_count',
      '评分: 时效 ≤5min 100 / ≤15min 80；CSAT ≥4.8 100 / ≥4.5 90 / ≥4.0 80；投诉 0/1/≥2 → 100/80/60；量 ≥100%/≥80%/其余 → 100/80/60',
      '评级: 综合 ≥90 A / ≥80 B / ≥70 C / <70 D；投诉 ≥2 次为 P0',
      '只做评分计算与建议，不算提成金额、不监控聊天，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供绩效台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeScorecard(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[scorecard] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
