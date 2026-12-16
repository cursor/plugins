#!/usr/bin/env node
// 企微会话存档策略自查：只做清单完成度的确定性计算，合规要求以企业微信官方与法规为准。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['item', 'status', 'owner'];

export const CHECKLIST = Object.freeze([
  { id: 'cert', label: '企业认证与主体资质', keys: ['企业认证', '认证', '主体'], requirement: '企业已完成企业微信认证，存档使用主体与认证主体一致。' },
  { id: 'license', label: '会话存档接口许可开通', keys: ['接口许可', '许可', '会话存档'], requirement: '在管理后台确认会话存档能力已开通，接口许可范围与人数匹配，以官方说明为准。' },
  { id: 'staff_notice', label: '员工告知与确认记录', keys: ['员工告知'], requirement: '向全体使用员工书面告知存档范围与用途，并保留员工确认记录；未告知不采集。' },
  { id: 'client_notice', label: '客户告知文案与触点', keys: ['客户告知', '告知文案'], requirement: '在欢迎语、群公告等触点告知客户会话可能存档；未告知不采集。' },
  { id: 'retention', label: '留存期限与存储位置', keys: ['留存期限', '保存期限', '留存'], requirement: '明确留存期限与存储位置（境内），到期删除流程可执行。' },
  { id: 'desensitize', label: '敏感信息脱敏与访问最小化', keys: ['敏感词', '脱敏'], requirement: '身份证号、银行卡号等敏感字段脱敏存储；查看范围最小化。' },
  { id: 'access', label: '数据访问权限与审批', keys: ['访问权限', '数据访问'], requirement: '谁能查看、导出存档有明确授权与审批记录，不共享管理员账号。' },
  { id: 'audit_log', label: '审计日志与操作留痕', keys: ['审计日志', '日志'], requirement: '查看、导出操作留日志，定期抽查异常访问。' },
  { id: 'backup', label: '备份与导出口径', keys: ['备份', '导出'], requirement: '备份加密、导出走审批；导出文件不离开企业可控环境。' },
  { id: 'handover', label: '离职继承与存档边界', keys: ['离职继承'], requirement: '离职继承不含聊天记录；聊天记录留存依赖会话存档，两者边界要写进制度。' },
]);

const STATUS_ALIAS = Object.freeze({
  done: 'done', 完成: 'done', 是: 'done', 已完成: 'done', true: 'done', '1': 'done',
  todo: 'todo', 未完成: 'todo', 否: 'todo', 待办: 'todo', false: 'todo', '0': 'todo',
  unknown: 'unknown', 未知: 'unknown', 不确定: 'unknown',
});

const STATUS_LABELS = Object.freeze({ done: '已完成', todo: '待办', unknown: '未知' });

const BENCHMARKS = Object.freeze({ greenScore: 85, yellowScore: 60 });

export const BOUNDARY_TEXT = '会话存档须企业开通相应能力并完成员工与客户告知后方可使用，未告知不采集；离职继承不含聊天记录，聊天记录留存依赖会话存档；不破解、不绕过官方存档流程。';

function normalizeItem(value) {
  return String(value || '').trim().replace(/\s+/g, '');
}

function normalizeStatus(value, where) {
  const key = String(value || '').trim().toLowerCase();
  const mapped = STATUS_ALIAS[key] || STATUS_ALIAS[String(value || '').trim()];
  if (!mapped) throw new Error(`${where} status 必须是 done/todo/unknown（或 完成/未完成/未知）`);
  return mapped;
}

function matchChecklist(itemText) {
  for (const entry of CHECKLIST) {
    if (entry.label === itemText) return entry;
    if (entry.keys.some((key) => itemText.includes(key) || key.includes(itemText))) return entry;
    if (itemText.length >= 2 && entry.label.includes(itemText)) return entry;
  }
  return null;
}

function checkRows(rows) {
  const results = [];
  const warnings = [];
  const actions = [];
  const matched = new Set();

  rows.forEach((row, index) => {
    const where = `第 ${index + 1} 行`;
    const itemText = normalizeItem(row.item);
    if (!itemText) throw new Error(`${where} item 为空`);
    const status = normalizeStatus(row.status, where);
    const owner = String(row.owner || '').slice(0, 30).trim();
    const entry = matchChecklist(itemText);
    if (entry) {
      matched.add(entry.id);
      results.push({ id: entry.id, item: entry.label, status, owner: owner || '未登记', note: entry.requirement });
      if (status === 'todo') actions.push(`落实「${entry.label}」：${entry.requirement}`);
      if (status === 'unknown') actions.push(`确认「${entry.label}」的实际状态并补录台账`);
    } else {
      warnings.push({
        detail: `${where}「${row.item}」不在标准清单内，按自定义项记录`,
        action: '确认该项是否属于存档策略范围；是则并入清单管理，否则移出台账',
      });
      results.push({ id: `custom_${index + 1}`, item: row.item, status, owner: owner || '未登记', note: '自定义项' });
    }
  });

  const missing = CHECKLIST.filter((entry) => !matched.has(entry.id));
  for (const entry of missing) {
    results.push({ id: entry.id, item: entry.label, status: 'todo', owner: '未登记', note: entry.requirement });
    actions.push(`补录「${entry.label}」到台账并推进落实：${entry.requirement}`);
  }

  const order = { done: 0, todo: 1, unknown: 2 };
  results.forEach((item, index) => {
    item._order = item.id.startsWith('custom_') ? 1000 + index : CHECKLIST.findIndex((entry) => entry.id === item.id);
  });
  results.sort((a, b) => a._order - b._order || order[a.status] - order[b.status]);
  const total = CHECKLIST.length;
  const done = results.filter((item) => item.status === 'done').length;
  const todo = results.filter((item) => item.status === 'todo').length;
  const unknown = results.filter((item) => item.status === 'unknown').length;
  const score = Math.round((done / total) * 100);
  const grade = score >= BENCHMARKS.greenScore ? 'green' : score >= BENCHMARKS.yellowScore ? 'yellow' : 'red';

  return { results, warnings, actions: [...new Set(actions)], missing, stats: { total, done, todo, unknown, score, grade } };
}

export function auditArchive(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const normalized = rows.map((row, index) => {
    if (row && row._normalized) return row;
    const where = `第 ${index + 1} 行`;
    return {
      _normalized: true,
      item: String(row.item || ''),
      status: normalizeStatus(row.status, where),
      owner: String(row.owner || ''),
    };
  });
  const checked = checkRows(normalized);
  return {
    total_rows: rows.length,
    grade: checked.stats.grade,
    score: checked.stats.score,
    stats: checked.stats,
    results: checked.results,
    warnings: checked.warnings,
    missing: checked.missing.map((entry) => entry.label),
    actions: checked.actions,
    benchmark: BENCHMARKS,
    notes: [
      BOUNDARY_TEXT,
      '自查结果是内部合规管理的参考，不是法律意见；存档能力的开通与使用以企业微信官方说明为准。',
      '台账里不要出现员工或客户的个人信息，用岗位或工号标识负责人。',
    ],
  };
}

export function parseArchiveCsv(text) {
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
    normalizeStatus(row.status, `第 ${i + 1} 行`);
    rows.push(row);
  }
  return rows;
}

export function parseArchiveJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    normalizeStatus(item.status, `第 ${index + 1} 条`);
    return item;
  });
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 企微会话存档策略自查报告');
  lines.push('');
  lines.push(`> ${result.notes[0]}`);
  lines.push('');
  lines.push(`总体：清单 10 项，完成 ${result.stats.done} 项，得分 ${result.score}（≥85 green / ≥60 yellow），评级 ${result.grade}；缺录 ${result.missing.length} 项，自定义项 ${result.warnings.length} 项。`);
  lines.push('');
  lines.push('| 清单项 | 状态 | 负责人 | 要求 |');
  lines.push('| --- | --- | --- | --- |');
  for (const item of result.results) {
    lines.push(`| ${item.item} | ${STATUS_LABELS[item.status]} | ${item.owner} | ${item.note} |`);
  }
  if (result.warnings.length) {
    lines.push('');
    lines.push('### 清单外条目');
    for (const warning of result.warnings) {
      lines.push(`- ${warning.detail} → ${warning.action}`);
    }
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 整改动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不破解、不绕过官方存档流程、不采集未告知的会话；自查结果不是法律意见，存档开通与使用以企业微信官方说明为准。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseArchiveJson(trimmed);
  return parseArchiveCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/archive-check.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: item, status(done|todo|unknown 或 完成/未完成/未知), owner',
      '内置 10 项存档策略清单；缺录的清单项按待办计。得分 = 已完成 / 10，≥85 green、≥60 yellow。',
      '会话存档须企业开通能力并完成员工与客户告知；离职继承不含聊天记录，聊天记录留存依赖会话存档。',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供存档策略台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = auditArchive(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[archive-check] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
