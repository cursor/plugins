#!/usr/bin/env node
// 企微群发排期冲突检测：只做日期与频控口径的确定性计算，不做主观判断。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['date', 'sender_type', 'audience', 'content'];

export const LIMITS = Object.freeze({
  personalPerDay: 1,
  corporatePerMonth: 4,
  minIntervalDays: 3,
});

const SENDER_ALIAS = Object.freeze({
  personal: 'personal',
  个人: 'personal',
  员工: 'personal',
  corporate: 'corporate',
  企业: 'corporate',
  公司: 'corporate',
});

const SENDER_LABELS = Object.freeze({ personal: '个人群发', corporate: '企业群发' });

const RULE_LABELS = Object.freeze({
  personalPerDay: '同日多条个人群发（官方口径：每客户每天 1 条）',
  corporatePerMonth: '当月企业群发超额（官方口径：每客户每自然月 4 条）',
  minInterval: '相邻触达间隔不足 3 天',
});

const ACTIONS = Object.freeze({
  personalPerDay: ['同一客户同一天只保留 1 条个人群发，其余合并或错开日期'],
  corporatePerMonth: ['当月企业群发移出超量部分，或并入企业统一通知'],
  minInterval: ['把相邻触达拉开到 3 天以上；先跟进而后触达，避免连续打扰'],
});

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function parseDate(value, where) {
  const text = String(value || '').trim();
  if (!DATE_RE.test(text)) throw new Error(`${where} 日期必须是 YYYY-MM-DD`);
  const ms = Date.parse(`${text}T00:00:00Z`);
  if (Number.isNaN(ms)) throw new Error(`${where} 日期无效：${text}`);
  return { text, ms };
}

function normalizeSender(value, where) {
  const key = String(value || '').trim().toLowerCase();
  const mapped = SENDER_ALIAS[key];
  if (!mapped) throw new Error(`${where} sender_type 必须是 personal（个人群发）或 corporate（企业群发）`);
  return mapped;
}

function checkRows(rows, limits = LIMITS) {
  const conflicts = [];
  const warnings = [];

  const personalByDay = new Map();
  const corporateByMonth = new Map();
  const byAudience = new Map();

  rows.forEach((row, index) => {
    if (row.sender_type === 'personal') {
      const dayKey = `${row.audience}|${row.date.text}`;
      const list = personalByDay.get(dayKey) || [];
      list.push(index + 1);
      personalByDay.set(dayKey, list);
    } else {
      const monthKey = `${row.audience}|${row.date.text.slice(0, 7)}`;
      const list = corporateByMonth.get(monthKey) || [];
      list.push(index + 1);
      corporateByMonth.set(monthKey, list);
    }
    const timeline = byAudience.get(row.audience) || [];
    timeline.push({ ms: row.date.ms, row: index + 1, date: row.date.text, sender: row.sender_type });
    byAudience.set(row.audience, timeline);
  });

  for (const [dayKey, list] of personalByDay) {
    if (list.length > limits.personalPerDay) {
      const [audience] = dayKey.split('|');
      conflicts.push({
        rule: 'personalPerDay',
        label: RULE_LABELS.personalPerDay,
        audience,
        detail: `${dayKey.split('|').pop()} 有 ${list.length} 条个人群发（行 ${list.join(', ')}）`,
        rows: list,
        action: ACTIONS.personalPerDay[0],
      });
    }
  }
  for (const [monthKey, list] of corporateByMonth) {
    if (list.length > limits.corporatePerMonth) {
      const [audience] = monthKey.split('|');
      conflicts.push({
        rule: 'corporatePerMonth',
        label: RULE_LABELS.corporatePerMonth,
        audience,
        detail: `${monthKey.split('|').pop()} 有 ${list.length} 条企业群发（行 ${list.join(', ')}）`,
        rows: list,
        action: ACTIONS.corporatePerMonth[0],
      });
    }
  }
  for (const [audience, timeline] of byAudience) {
    const sorted = [...timeline].sort((a, b) => a.ms - b.ms);
    for (let i = 1; i < sorted.length; i += 1) {
      const gapDays = Math.round((sorted[i].ms - sorted[i - 1].ms) / 86400000);
      if (gapDays > 0 && gapDays < limits.minIntervalDays) {
        warnings.push({
          rule: 'minInterval',
          label: RULE_LABELS.minInterval,
          audience,
          sender_type: sorted[i].sender,
          detail: `${sorted[i - 1].date} → ${sorted[i].date} 仅隔 ${gapDays} 天（行 ${sorted[i - 1].row} / ${sorted[i].row}）`,
          action: ACTIONS.minInterval[0],
        });
      }
    }
  }

  const summary = [];
  for (const [audience, timeline] of byAudience) {
    const entry = { audience, personal: 0, corporate: 0 };
    for (const item of timeline) {
      if (item.sender === 'personal') entry.personal += 1;
      else entry.corporate += 1;
    }
    summary.push(entry);
  }

  return { conflicts, warnings, summary };
}

function toNormalizedRow(row, where) {
  if (row && row.date && typeof row.date === 'object' && typeof row.date.ms === 'number') return row;
  return normalizePlanRow(row, where);
}

export function planBroadcasts(rows, limits = LIMITS) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const normalized = rows.map((row, index) => toNormalizedRow(row, `第 ${index + 1} 行`));
  const checked = checkRows(normalized, limits);
  const grade = checked.conflicts.length ? 'red' : checked.warnings.length ? 'yellow' : 'green';
  const actions = [];
  for (const conflict of checked.conflicts) actions.push(conflict.action);
  for (const warning of checked.warnings) actions.push(warning.action);
  return {
    total: rows.length,
    grade,
    conflicts: checked.conflicts,
    warnings: checked.warnings,
    audiences: checked.summary,
    actions: [...new Set(actions)],
    limits,
    notes: [
      '频控口径参照企业微信官方群发助手规则：个人群发每客户每天 1 条、企业群发每客户每自然月 4 条，以官方说明为准。',
      'audience 用客户分组或客户群名称标识，不要填客户手机号等个人信息。',
      '本脚本只做排期自查，不代发群发；发送一律通过企业微信官方群发助手由人工执行。',
    ],
  };
}

export function parsePlanCsv(text) {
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
    rows.push(normalizePlanRow(row, `第 ${i + 1} 行`));
  }
  return rows;
}

export function parsePlanJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    return normalizePlanRow(item, `第 ${index + 1} 条`);
  });
}

function normalizePlanRow(row, where) {
  const date = parseDate(row.date, where);
  const sender_type = normalizeSender(row.sender_type, where);
  const audience = String(row.audience || '').slice(0, 40).trim();
  if (!audience) throw new Error(`${where} audience 为空`);
  const content = String(row.content || '').slice(0, 200).trim();
  if (!content) throw new Error(`${where} content 为空`);
  return { date, sender_type, audience, content };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 企微群发排期自查报告');
  lines.push('');
  lines.push('> 频控口径参照企业微信官方群发助手规则，以官方说明为准；本表只做排期自查，不代发。');
  lines.push('');
  lines.push(`总体：${result.total} 条排期，评级 ${result.grade}；冲突 ${result.conflicts.length} 项，提示 ${result.warnings.length} 项。`);
  lines.push('');
  lines.push('| 客户/分组 | 个人群发 | 企业群发 |');
  lines.push('| --- | --- | --- |');
  for (const entry of result.audiences) {
    lines.push(`| ${entry.audience} | ${entry.personal} | ${entry.corporate} |`);
  }
  if (result.conflicts.length) {
    lines.push('');
    lines.push('### 频控冲突（必须调整）');
    for (const conflict of result.conflicts) {
      lines.push(`- ${conflict.label}：${conflict.detail} → ${conflict.action}`);
    }
  }
  if (result.warnings.length) {
    lines.push('');
    lines.push('### 节奏提示（建议调整）');
    for (const warning of result.warnings) {
      lines.push(`- ${warning.detail} → ${warning.action}`);
    }
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 排期调整动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不代发群发、不使用自动群发或批量外挂；发送一律通过企业微信官方群发助手由人工执行；文案遵守广告法，不做虚假承诺。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parsePlanJson(trimmed);
  return parsePlanCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/broadcast-plan.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: date(YYYY-MM-DD), sender_type(personal|corporate), audience, content',
      '频控口径: 个人群发每客户每天 1 条；企业群发每客户每自然月 4 条；相邻触达建议间隔 ≥3 天（以企业微信官方说明为准）。',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供群发排期 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = planBroadcasts(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[broadcast-plan] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
