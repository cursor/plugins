#!/usr/bin/env node
// 选型评分：只做加权计算与分歧标记，不虚假对比、不代写评估结论、不绑定销售。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['req_code', 'category', 'weight', 'personal_score', 'wecom_score'];
export const CATEGORIES = ['compliance', 'features', 'cost', 'team', 'migration'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const WEIGHT_RE = /^[1-5]$/;
const SCORE_RE = /^[0-5]$/;

const round1 = (n) => Math.round(n * 10) / 10;

export function diffOf(entry) {
  return Math.abs(entry.personal_score - entry.wecom_score);
}

export function riskTypesOf(entry) {
  const risks = [];
  const diff = diffOf(entry);
  if (entry.weight >= 4 && diff >= 3) risks.push('关键项分歧');
  if (diff === 0) risks.push('无区分度');
  if (entry.weight <= 2) risks.push('低权重');
  return risks;
}

export function priorityOf(entry) {
  if (entry.weight >= 4 && diffOf(entry) >= 3) return 'P0';
  if (riskTypesOf(entry).length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.risks.includes('关键项分歧')) actions.push('权重高且分差大：先补充事实依据（合规要求、功能清单、成本报价），再人工评审');
  if (entry.risks.includes('无区分度')) actions.push('两边得分相同：核对评分依据是否充分，避免拍脑袋');
  if (entry.risks.includes('低权重')) actions.push('权重过低影响结论区分度：确认重要性，必要时调整权重或删除该项');
  if (!entry.risks.length) actions.push('评分依据充分，保持');
  return actions;
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 req_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 req_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 req_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const req_code = normalizeCode(row.req_code, index);
  const category = String(row.category || '').trim().toLowerCase();
  if (!CATEGORIES.includes(category)) throw new Error(`第 ${index} 行 category 必须是 ${CATEGORIES.join('/')} 之一`);
  const weight = String(row.weight === undefined || row.weight === null ? '' : row.weight).trim();
  if (!WEIGHT_RE.test(weight)) throw new Error(`第 ${index} 行 weight 需为 1–5 的整数`);
  const personal_score = String(row.personal_score === undefined || row.personal_score === null ? '' : row.personal_score).trim();
  if (!SCORE_RE.test(personal_score)) throw new Error(`第 ${index} 行 personal_score 需为 0–5 的整数`);
  const wecom_score = String(row.wecom_score === undefined || row.wecom_score === null ? '' : row.wecom_score).trim();
  if (!SCORE_RE.test(wecom_score)) throw new Error(`第 ${index} 行 wecom_score 需为 0–5 的整数`);
  return { req_code, category, weight: Number(weight), personal_score: Number(personal_score), wecom_score: Number(wecom_score) };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.req_code)) dup.add(row.req_code);
    seen.add(row.req_code);
  }
  if (dup.size) throw new Error(`req_code 重复，一个需求项一行：${[...dup].join(', ')}`);
}

export function parseSelectionCsv(text) {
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

export function parseSelectionJson(text) {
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

export function analyzeSelections(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const risks = riskTypesOf(entry);
    const completed = { ...entry, diff: diffOf(entry), risks };
    const priority = priorityOf(completed);
    return { ...completed, priority, actions: actionsFor(completed) };
  });
  const count = (fn) => items.filter(fn).length;
  const personalTotal = items.reduce((acc, item) => acc + item.weight * item.personal_score, 0);
  const wecomTotal = items.reduce((acc, item) => acc + item.weight * item.wecom_score, 0);
  const maxTotal = items.reduce((acc, item) => acc + item.weight * 5, 0);
  const recommendation = personalTotal > wecomTotal ? 'personal' : personalTotal < wecomTotal ? 'wecom' : 'tie';
  const byCategory = {};
  for (const category of CATEGORIES) {
    const group = items.filter((item) => item.category === category);
    byCategory[category] = {
      count: group.length,
      weight_total: group.reduce((acc, item) => acc + item.weight, 0),
      personal_total: group.reduce((acc, item) => acc + item.weight * item.personal_score, 0),
      wecom_total: group.reduce((acc, item) => acc + item.weight * item.wecom_score, 0),
    };
  }
  return {
    items,
    summary: {
      total: items.length,
      personal_total: personalTotal,
      wecom_total: wecomTotal,
      max_total: maxTotal,
      personal_rate: maxTotal > 0 ? round1((personalTotal / maxTotal) * 100) : null,
      wecom_rate: maxTotal > 0 ? round1((wecomTotal / maxTotal) * 100) : null,
      recommendation,
      critical_count: count((i) => i.risks.includes('关键项分歧')),
      no_diff_count: count((i) => i.risks.includes('无区分度')),
      low_weight_count: count((i) => i.risks.includes('低权重')),
      by_category: byCategory,
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      '评分 0–5：5 完全满足、0 完全不满足；加权总分 = Σ(权重×得分)，满分 = Σ权重×5。',
      'P0：权重 ≥4 且分差 ≥3 的关键项分歧，必须人工评审后再定结论。',
      '选型结论只是加权计算的参考，合规要求以官方规则与专业人士意见为准。',
    ],
  };
}

const CATEGORY_LABEL = { compliance: '合规', features: '功能', cost: '成本', team: '团队协作', migration: '迁移' };
const REC_LABEL = { personal: '个微', wecom: '企微', tie: '两边持平（需人工评估）' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微企微选型评估报告');
  lines.push('');
  lines.push('> 选型结论是加权计算的参考，合规要求以官方规则与专业人士意见为准；关键分歧项必须人工评审。');
  lines.push('');
  lines.push('| 需求项 | 类别 | 权重 | 个微 | 企微 | 分差 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    lines.push(`| ${entry.req_code} | ${CATEGORY_LABEL[entry.category]} | ${entry.weight} | ${entry.personal_score} | ${entry.wecom_score} | ${entry.diff} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  const s = result.summary;
  lines.push('');
  lines.push(`加权总分：个微 ${s.personal_total} / 企微 ${s.wecom_total}（满分 ${s.max_total}）；得分率：个微 ${s.personal_rate}% / 企微 ${s.wecom_rate}%；初步倾向：${REC_LABEL[s.recommendation]}。`);
  lines.push(`风险汇总：关键项分歧 ${s.critical_count} 项（需人工评审）、无区分度 ${s.no_diff_count} 项、低权重 ${s.low_weight_count} 项；P0 ${s.p0_count} / P1 ${s.p1_count} / P2 ${s.p2_count}。`);
  lines.push('');
  lines.push('分类汇总：');
  for (const category of CATEGORIES) {
    const g = s.by_category[category];
    lines.push(`- ${CATEGORY_LABEL[category]}：${g.count} 项，权重合计 ${g.weight_total}，个微 ${g.personal_total} / 企微 ${g.wecom_total}`);
  }
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.req_code}（${entry.priority} / ${entry.risks.join('、') || '待评审'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不虚假对比、不代写评估结论、不绑定销售、不承诺选型效果；选型评估只做加权计算，合规要求以官方规则与专业人士意见为准，迁移操作遵循官方通道并先备份。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseSelectionJson(trimmed);
  return parseSelectionCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/selector.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: req_code, category, weight, personal_score, wecom_score',
      'category: compliance 合规 / features 功能 / cost 成本 / team 团队协作 / migration 迁移',
      'weight: 1–5；得分: 0–5；加权总分 = Σ(权重×得分)',
      '风险: 关键项分歧(权重≥4且分差≥3, P0)、无区分度(分差=0)、低权重(权重≤2)',
      '只做加权计算与分歧标记，不虚假对比、不代写评估结论，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供选型评分 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeSelections(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[selector] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
