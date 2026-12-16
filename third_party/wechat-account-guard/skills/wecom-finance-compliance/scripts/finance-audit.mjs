#!/usr/bin/env node
// 企微金融话术合规抽检：只做启发式词表初筛与计分；监管口径与机构制度优先。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['scenario', 'script_text', 'disclosure', 'needs_double_record', 'double_record'];

// 启发式词表：仅作初筛，不构成法律意见；命中片段脱敏展示。
export const LEXICON = Object.freeze({
  高危_承诺收益: Object.freeze(['稳赚', '保本', '躺赚', '零风险', '保证收益', '只涨不跌', '包赚']),
  中危_夸大: Object.freeze(['翻倍', '稳赢', '最安全', '绝对']),
  中危_误导: Object.freeze(['独家消息', '内幕消息', '代客操作', '最后机会']),
});

export const HIGH_SCORE = 3;
export const MID_SCORE = 1;
export const RED_TOTAL = 5;
export const YELLOW_TOTAL = 2;

function parseRow(item, index) {
  const scenario = String(item.scenario || '').slice(0, 40).trim();
  if (!scenario) throw new Error(`第 ${index + 1} 条 scenario 为空`);
  return {
    scenario,
    script_text: String(item.script_text || '').slice(0, 500).trim(),
    disclosure: String(item.disclosure || '').trim(),
    needs_double_record: String(item.needs_double_record || '').trim().toLowerCase(),
    double_record: String(item.double_record || '').trim(),
  };
}

export function parseFinanceCsv(text) {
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

export function parseFinanceJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

function isYes(raw) {
  return ['yes', '是', '需要', 'y'].includes(raw);
}

function normalizeDisclosure(raw) {
  if (['已做', '已披露', '已展示'].includes(raw)) return 'done';
  if (['未做', '未披露', '未展示'].includes(raw)) return 'missing';
  if (['不适用', '无需'].includes(raw)) return 'na';
  return 'unknown';
}

function normalizeDouble(raw) {
  if (['已双录', '已完成', '已留痕'].includes(raw)) return 'done';
  if (['未双录', '未完成', '未留痕'].includes(raw)) return 'missing';
  if (['不适用', '无需'].includes(raw)) return 'na';
  return 'unknown';
}

export function matchWords(text) {
  const hits = [];
  const categories = Object.entries(LEXICON);
  for (const [category, words] of categories) {
    for (const word of words) {
      if (text.includes(word)) hits.push({ word, category, severity: category.startsWith('高危') ? 'high' : 'mid' });
    }
  }
  return hits;
}

export function maskSnippet(text, words) {
  let masked = text;
  for (const word of words) {
    masked = masked.split(word).join('▇'.repeat(Math.max(2, word.length)));
  }
  return masked;
}

export function analyzeFinance(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的抽检数据行');
  const items = rows.map((row) => {
    const hits = matchWords(row.script_text);
    const highHits = hits.filter((hit) => hit.severity === 'high');
    const disclosure = normalizeDisclosure(row.disclosure);
    const needsDouble = isYes(row.needs_double_record);
    const doubleState = normalizeDouble(row.double_record);
    let points = 0;
    points += highHits.length * HIGH_SCORE;
    points += hits.filter((hit) => hit.severity === 'mid').length * MID_SCORE;
    if (disclosure === 'missing') points += MID_SCORE;
    const doubleMissing = needsDouble && doubleState === 'missing';
    if (doubleMissing) points += HIGH_SCORE;
    const reasons = [];
    if (highHits.length) reasons.push(`承诺收益类词命中 ${highHits.length} 处（高危）`);
    const midHits = hits.filter((hit) => hit.severity === 'mid');
    if (midHits.length) reasons.push(`夸大/误导类词命中 ${midHits.length} 处`);
    if (doubleMissing) reasons.push('需双录场景未双录（高危）');
    if (disclosure === 'missing') reasons.push('信息披露未做');
    if (disclosure === 'unknown') reasons.push('信息披露状态待确认');
    if (doubleState === 'unknown' && needsDouble) reasons.push('双录状态待确认');
    const highRisk = highHits.length > 0 || doubleMissing;
    let grade = 'green';
    if (highRisk || points >= RED_TOTAL) grade = 'red';
    else if (points >= YELLOW_TOTAL) grade = 'yellow';
    const actions = [];
    if (highHits.length) actions.push('命中承诺收益类表述立即停用，复核同类话术并更新话术库');
    if (doubleMissing) actions.push('需双录场景未双录：暂停相关展业动作，补留痕流程');
    if (disclosure === 'missing') actions.push('信息披露未做：补齐要素后重新过审');
    if (midHits.length) actions.push('夸大/误导类表述人工复核，按机构制度整改');
    if (!actions.length) actions.push('未命中风险词：保持抽检节奏，词表按监管口径季度更新');
    return {
      scenario: row.scenario,
      script_masked: maskSnippet(row.script_text, hits.map((hit) => hit.word)) || '（空话术）',
      hits,
      disclosure,
      double_state: doubleState,
      needs_double_record: needsDouble,
      double_missing: doubleMissing,
      points,
      grade,
      reasons,
      actions,
    };
  });
  const total = items.length;
  const redCount = items.filter((item) => item.grade === 'red').length;
  const yellowCount = items.filter((item) => item.grade === 'yellow').length;
  let overall = 'green';
  if (redCount) overall = 'red';
  else if (yellowCount) overall = 'yellow';
  return {
    items,
    total,
    red_count: redCount,
    yellow_count: yellowCount,
    overall,
    notes: [
      '词表为启发式初筛口径；监管要求与机构制度优先，合规结论由法务与合规确认，不构成法律意见。',
      '高危词与需双录未双录各计 3 分、中危与信息披露未做各计 1 分；总分 ≥5 或命中高危 → 红；≥2 黄。',
      '自查基于企业自有会话记录且以完成员工与客户告知为前提；命中片段脱敏展示。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 金融话术合规抽检');
  lines.push('');
  lines.push(`> 抽检 ${result.total} 条：红 ${result.red_count}、黄 ${result.yellow_count}（总体 ${result.overall}）。`);
  lines.push('');
  lines.push('| 场景 | 脱敏片段 | 计分 | 分级 | 风险点 |');
  lines.push('| --- | --- | --- | --- | --- |');
  for (const item of result.items) {
    lines.push(
      `| ${item.scenario} | ${item.script_masked} | ${item.points} | ${item.grade} | ${item.reasons.join('；') || '—'} |`,
    );
  }
  const withActions = result.items.filter((item) => item.grade !== 'green');
  if (withActions.length) {
    lines.push('');
    for (const item of withActions) {
      lines.push(`### 整改动作：${item.scenario}`);
      for (const action of item.actions) lines.push(`- ${action}`);
      lines.push('');
    }
  }
  lines.push('边界：词表仅为启发式初筛；监管与机构制度优先，合规结论由法务与合规确认，不构成法律意见。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseFinanceJson(trimmed);
  return parseFinanceCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/finance-audit.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: scenario, script_text, disclosure, needs_double_record, double_record',
      '计分: 高危词/需双录未双录 +3；中危词/信息披露未做 +1；总分 ≥5 或高危 → 红；≥2 黄',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供话术抽检 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeFinance(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[finance-audit] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
