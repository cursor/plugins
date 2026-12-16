#!/usr/bin/env node
// 培训台账诊断：只做掌握率与考核计算，不 AI 冒充真人、不替代培训管理制度。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['member_code', 'scripts_mastered', 'scripts_total', 'drills_done', 'drills_required', 'quiz_score'];
export const MASTERY_RATE = 0.8;
export const QUIZ_PASS = 80;
export const QUIZ_RETAKE = 60;

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,5}$/;

const round1 = (n) => Math.round(n * 10) / 10;

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.scripts_total > 0 && entry.scripts_mastered / entry.scripts_total < MASTERY_RATE) risks.push('掌握不足');
  if (entry.drills_done < entry.drills_required) risks.push('陪练未完成');
  if (entry.quiz_score < QUIZ_PASS) risks.push('考核不过');
  return risks;
}

export function priorityOf(entry) {
  if (entry.quiz_score < QUIZ_RETAKE) return 'P0';
  if (riskTypesOf(entry).length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.quiz_score < QUIZ_RETAKE) actions.push(`本周重学未掌握话术并加练 2 轮陪练，再约补考（当前 ${entry.quiz_score} 分）`);
  else if (entry.risks.includes('考核不过')) actions.push('针对扣分项复盘话术要点，一周内再测');
  if (entry.risks.includes('掌握不足')) actions.push('按场景补练未掌握话术，每个场景至少 2 轮陪练');
  if (entry.risks.includes('陪练未完成')) actions.push(`本周补齐陪练 ${entry.drills_required - entry.drills_done} 轮，由带教人陪练并记录`);
  if (!entry.risks.length) actions.push('保持训练节奏，话术库更新时同步学习');
  return actions;
}

function parseInt0(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!INT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为非负整数`);
  return Number(text);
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
  const scripts_mastered = parseInt0(row.scripts_mastered, index, 'scripts_mastered');
  const scripts_total = parseInt0(row.scripts_total, index, 'scripts_total');
  const drills_done = parseInt0(row.drills_done, index, 'drills_done');
  const drills_required = parseInt0(row.drills_required, index, 'drills_required');
  const quiz_score = parseInt0(row.quiz_score, index, 'quiz_score');
  if (quiz_score > 100) throw new Error(`第 ${index} 行 quiz_score 需为 0–100 的整数`);
  if (scripts_mastered > scripts_total) throw new Error(`第 ${index} 行 scripts_mastered 不能大于 scripts_total`);
  return { member_code, scripts_mastered, scripts_total, drills_done, drills_required, quiz_score };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.member_code)) dup.add(row.member_code);
    seen.add(row.member_code);
  }
  if (dup.size) throw new Error(`member_code 重复，一个成员一行：${[...dup].join(', ')}`);
}

export function parseTrainingCsv(text) {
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

export function parseTrainingJson(text) {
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

export function analyzeTraining(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const risks = riskTypesOf(entry);
    const completed = { ...entry, risks };
    const priority = priorityOf(completed);
    return { ...completed, priority, actions: actionsFor(completed) };
  });
  const count = (fn) => items.filter(fn).length;
  const sum = (key) => items.reduce((acc, item) => acc + item[key], 0);
  const masteredTotal = sum('scripts_mastered');
  const scriptsTotal = sum('scripts_total');
  const drillsDone = sum('drills_done');
  const drillsRequired = sum('drills_required');
  return {
    items,
    summary: {
      total: items.length,
      mastered_total: masteredTotal,
      total_scripts: scriptsTotal,
      mastery_rate: scriptsTotal > 0 ? round1((masteredTotal / scriptsTotal) * 100) : null,
      drills_done_total: drillsDone,
      drills_required_total: drillsRequired,
      drills_completion_rate: drillsRequired > 0 ? round1((drillsDone / drillsRequired) * 100) : null,
      quiz_avg: round1(sum('quiz_score') / items.length),
      pass_rate: round1((count((i) => i.quiz_score >= QUIZ_PASS) / items.length) * 100),
      under_60_count: count((i) => i.quiz_score < QUIZ_RETAKE),
      mastery_gap_count: count((i) => i.risks.includes('掌握不足')),
      drills_gap_count: count((i) => i.risks.includes('陪练未完成')),
      quiz_fail_count: count((i) => i.risks.includes('考核不过')),
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      `掌握不足 = 掌握 < 总数的 ${MASTERY_RATE * 100}%；陪练未完成 = 已练 < 应练；考核不过 = 低于 ${QUIZ_PASS} 分。`,
      `P0：考核低于 ${QUIZ_RETAKE} 分（本周补考）；P1：命中任一风险；P2：达标。`,
      '考核是训练质量的度量，不是处罚工具；补考安排需符合劳动用工规范。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微话术培训与新人带教报告');
  lines.push('');
  lines.push('> 考核是训练质量的度量，不是处罚工具；补考安排需符合劳动用工规范。');
  lines.push('');
  lines.push('| 成员 | 掌握 | 应掌握 | 陪练 | 应练 | 考核分 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    lines.push(`| ${entry.member_code} | ${entry.scripts_mastered} | ${entry.scripts_total} | ${entry.drills_done} | ${entry.drills_required} | ${entry.quiz_score} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  const s = result.summary;
  lines.push('');
  lines.push(`汇总：${s.total} 名成员；掌握率 ${s.mastery_rate}%（${s.mastered_total}/${s.total_scripts}）、陪练完成率 ${s.drills_completion_rate}%（${s.drills_done_total}/${s.drills_required_total}）、平均考核分 ${s.quiz_avg}、过关率 ${s.pass_rate}%。`);
  lines.push(`风险汇总：掌握不足 ${s.mastery_gap_count} / 陪练未完成 ${s.drills_gap_count} / 考核不过 ${s.quiz_fail_count} / 低于 60 分 ${s.under_60_count}；P0 ${s.p0_count} / P1 ${s.p1_count} / P2 ${s.p2_count}。`);
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.member_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不 AI 冒充真人聊天、不替代培训管理制度、不自动考核扣罚、不监控员工聊天记录；涉及劳动用工与考核争议时应咨询专业人士并遵守适用法规。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseTrainingJson(trimmed);
  return parseTrainingCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/training-plan.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: member_code, scripts_mastered, scripts_total, drills_done, drills_required, quiz_score',
      '风险: 掌握不足(掌握<80%)、陪练未完成(已练<应练)、考核不过(<80分)',
      '优先级: 考核<60=P0(本周补考)；命中任一风险=P1；达标=P2',
      '只做台账诊断与训练建议，不 AI 冒充真人、不替代培训管理，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供训练台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeTraining(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[training-plan] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
