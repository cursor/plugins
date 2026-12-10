#!/usr/bin/env node
// 聊天记录备份健康盘点：只做天数分级、风险标记与动作建议，不读取聊天内容、不执行备份。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['device_code', 'os', 'last_backup_days', 'chat_size_gb', 'key_chats', 'drill_days'];
export const SYSTEMS = ['ios', 'android', 'windows', 'mac'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,5}$/;
const SIZE_RE = /^\d{1,4}(\.\d{1,1})?$/;
const MAX_GB = 2048;

export function backupGrade(days) {
  if (days <= 7) return 'good';
  if (days <= 30) return 'stale';
  return 'overdue';
}

export function drillGrade(days) {
  if (days <= 90) return 'ok';
  if (days <= 180) return 'due';
  return 'overdue';
}

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.backup === 'overdue') risks.push('备份超期');
  if (entry.backup === 'stale') risks.push('备份滞后');
  if (entry.drill === 'overdue') risks.push('演练超期');
  if (entry.drill === 'due') risks.push('演练到期');
  if (entry.chat_size_gb >= 64) risks.push('大容量');
  if (entry.key_chats === 0) risks.push('未标记关键会话');
  return risks;
}

export function priorityOf(entry) {
  const drillOverdue = entry.risks.includes('演练超期');
  if (entry.backup === 'overdue' || (drillOverdue && entry.key_chats > 0)) return 'P0';
  if (entry.risks.length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.backup === 'overdue') actions.push('今天用官方渠道完成一次完整备份，并在台账登记日期');
  if (entry.backup === 'stale') actions.push('72 小时内安排一次完整备份，恢复每周节奏');
  if (entry.drill === 'overdue') actions.push('两周内做一次恢复演练，抽查关键会话能否打开');
  if (entry.drill === 'due') actions.push('本月安排恢复演练，结果记入演练跟踪表');
  if (entry.risks.includes('大容量')) actions.push('先清理媒体文件或分区备份，避免单次备份超时失败');
  if (entry.risks.includes('未标记关键会话')) actions.push('整理关键会话清单（客户确认、订单、承诺），纳入优先备份');
  if (!actions.length) actions.push('维持现有节奏，纳入月度巡检');
  return actions;
}

function parseInt0(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!INT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为 0–99999 的整数天数`);
  return Number(text);
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 device_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 device_code 禁止使用手机号/IMEI，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 device_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const device_code = normalizeCode(row.device_code, index);
  const os = String(row.os || '').trim().toLowerCase();
  if (!SYSTEMS.includes(os)) throw new Error(`第 ${index} 行 os 必须是 ${SYSTEMS.join('/')} 之一`);
  const last_backup_days = parseInt0(row.last_backup_days, index, 'last_backup_days');
  const sizeText = String(row.chat_size_gb || '').trim();
  if (!SIZE_RE.test(sizeText)) throw new Error(`第 ${index} 行 chat_size_gb 需为非负数字，最多一位小数`);
  const chat_size_gb = Number(sizeText);
  if (chat_size_gb > MAX_GB) throw new Error(`第 ${index} 行 chat_size_gb 超出上限 ${MAX_GB}`);
  const key_chats = parseInt0(row.key_chats, index, 'key_chats');
  const drill_days = parseInt0(row.drill_days, index, 'drill_days');
  return { device_code, os, last_backup_days, chat_size_gb, key_chats, drill_days };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.device_code)) dup.add(row.device_code);
    seen.add(row.device_code);
  }
  if (dup.size) throw new Error(`device_code 重复，一台设备一行，请合并后再盘点：${[...dup].join(', ')}`);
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
    rows.push(parseRow(row, i + 1));
  }
  assertUnique(rows);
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
  const rows = data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    return parseRow(item, index + 1);
  });
  assertUnique(rows);
  return rows;
}

export function analyzeArchive(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const devices = rows.map((entry) => {
    const backup = backupGrade(entry.last_backup_days);
    const drill = drillGrade(entry.drill_days);
    const withGrades = { ...entry, backup, drill };
    const risks = riskTypesOf(withGrades);
    const completed = { ...withGrades, risks };
    const priority = priorityOf(completed);
    return { ...completed, priority, actions: actionsFor(completed) };
  });
  const count = (fn) => devices.filter(fn).length;
  return {
    devices,
    summary: {
      total: devices.length,
      backup_good: count((d) => d.backup === 'good'),
      backup_stale: count((d) => d.backup === 'stale'),
      backup_overdue: count((d) => d.backup === 'overdue'),
      drill_ok: count((d) => d.drill === 'ok'),
      drill_due: count((d) => d.drill === 'due'),
      drill_overdue: count((d) => d.drill === 'overdue'),
      key_chats_total: devices.reduce((sum, d) => sum + d.key_chats, 0),
      large_count: count((d) => d.risks.includes('大容量')),
      nokey_count: count((d) => d.risks.includes('未标记关键会话')),
      p0_count: count((d) => d.priority === 'P0'),
      p1_count: count((d) => d.priority === 'P1'),
      p2_count: count((d) => d.priority === 'P2'),
    },
    notes: [
      '备份分级：距上次完整备份 ≤7 天健康、8–30 天滞后、>30 天超期；演练分级：≤90 天正常、91–180 天到期、>180 天超期。',
      '结果是按所填天数的确定性计算，不代表官方备份状态。',
      '只用官方渠道备份与迁移，不读取聊天内容，不承诺恢复已删除记录。',
    ],
  };
}

const BACKUP_LABEL = { good: '健康', stale: '滞后', overdue: '超期' };
const DRILL_LABEL = { ok: '正常', due: '到期', overdue: '超期' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微聊天记录备份健康报告');
  lines.push('');
  lines.push('> 备份分级与演练分级按所填天数计算；只走官方渠道，不承诺恢复已删除记录。');
  lines.push('');
  lines.push('| 设备代号 | 系统 | 上次备份 | 备份分级 | 上次演练 | 演练分级 | 容量GB | 关键会话 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.devices) {
    lines.push(`| ${entry.device_code} | ${entry.os} | ${entry.last_backup_days} 天前 | ${BACKUP_LABEL[entry.backup]} | ${entry.drill_days} 天前 | ${DRILL_LABEL[entry.drill]} | ${entry.chat_size_gb} | ${entry.key_chats} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  lines.push('');
  lines.push(`汇总：${result.summary.total} 台设备；备份健康 ${result.summary.backup_good} / 滞后 ${result.summary.backup_stale} / 超期 ${result.summary.backup_overdue}；演练正常 ${result.summary.drill_ok} / 到期 ${result.summary.drill_due} / 超期 ${result.summary.drill_overdue}；关键会话合计 ${result.summary.key_chats_total} 个，大容量 ${result.summary.large_count} 台，未标记关键会话 ${result.summary.nokey_count} 台；P0 ${result.summary.p0_count} / P1 ${result.summary.p1_count} / P2 ${result.summary.p2_count}。`);
  for (const entry of result.devices.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.device_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：只用官方渠道备份与迁移，不使用第三方恢复工具，不读取聊天内容，不伪造或篡改记录；涉及法律纠纷的证据使用应咨询专业人士。');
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
      '用法: node scripts/archive-plan.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: device_code, os, last_backup_days, chat_size_gb, key_chats, drill_days',
      'os: ios / android / windows / mac',
      '分级: 备份 ≤7 健康 / 8–30 滞后 / >30 超期；演练 ≤90 正常 / 91–180 到期 / >180 超期',
      '风险: 备份超期、备份滞后、演练超期、演练到期、大容量(≥64GB)、未标记关键会话',
      '只做确定性分级与动作建议，不读取聊天内容，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供设备台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeArchive(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[archive-plan] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
