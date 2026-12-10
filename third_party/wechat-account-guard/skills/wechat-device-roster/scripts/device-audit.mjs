#!/usr/bin/env node
// 设备登录安全台账：只做台账分级与巡检建议，处置一律走官方渠道，不监控他人设备、不破解登录。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['device_code', 'owner_code', 'active_days_since_login', 'shared', 'security_check_days'];
export const SHARED_VALUES = ['yes', 'no'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,5}$/;

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.active_days_since_login > 30) risks.push('长期未登录');
  if (entry.shared === 'yes') risks.push('共用设备');
  if (entry.security_check_days > 90) risks.push('安全检查超期');
  return risks;
}

export function priorityOf(entry) {
  if (entry.shared === 'yes' && entry.security_check_days > 90) return 'P0';
  if (riskTypesOf(entry).length) return 'P1';
  return 'P2';
}

export function levelOf(priority) {
  if (priority === 'P0') return '高风险';
  if (priority === 'P1') return '待关注';
  return '安全';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.priority === 'P0') actions.push('当天处置：停止共用（一人一号一设备），走官方改密并补一次安全检查');
  if (entry.risks.includes('共用设备')) actions.push('收敛使用人：一人一号一设备；确需共用先补检查并禁用支付面');
  if (entry.risks.includes('安全检查超期')) actions.push('两周内补安全检查：登录设备管理逐台核对，陌生设备官方下线');
  if (entry.risks.includes('安全检查超期') && entry.security_check_days > 60 && entry.security_check_days <= 90) actions.push('本月内排期检查，避免进入超期区');
  if (entry.risks.includes('长期未登录')) actions.push('确认用途：不再使用的旧设备走官方下线；保留的先补检查再复用');
  if (entry.priority === 'P2') actions.push('保持季度巡检节奏，正常使用');
  return actions;
}

function parseInt0(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!INT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为 0–99999 的整数天数`);
  return Number(text);
}

function normalizeCode(value, index, col) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 ${col} 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 ${col} 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 ${col} 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const device_code = normalizeCode(row.device_code, index, 'device_code');
  const owner_code = normalizeCode(row.owner_code, index, 'owner_code');
  const active_days_since_login = parseInt0(row.active_days_since_login, index, 'active_days_since_login');
  const shared = String(row.shared || '').trim().toLowerCase();
  if (!SHARED_VALUES.includes(shared)) throw new Error(`第 ${index} 行 shared 必须是 ${SHARED_VALUES.join('/')} 之一`);
  const security_check_days = parseInt0(row.security_check_days, index, 'security_check_days');
  return { device_code, owner_code, active_days_since_login, shared, security_check_days };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.device_code)) dup.add(row.device_code);
    seen.add(row.device_code);
  }
  if (dup.size) throw new Error(`device_code 重复，一台设备一行：${[...dup].join(', ')}`);
}

export function parseDeviceCsv(text) {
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

export function parseDeviceJson(text) {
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

export function analyzeDevices(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const risks = riskTypesOf(entry);
    const priority = priorityOf(entry);
    const level = levelOf(priority);
    return { ...entry, risks, priority, level, actions: actionsFor({ ...entry, risks, priority }) };
  });
  const count = (fn) => items.filter(fn).length;
  return {
    items,
    summary: {
      total: items.length,
      long_inactive_count: count((i) => i.active_days_since_login > 30),
      shared_count: count((i) => i.shared === 'yes'),
      overdue_check_count: count((i) => i.security_check_days > 90),
      due_soon_count: count((i) => i.security_check_days > 60 && i.security_check_days <= 90),
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      '风险标签：长期未登录（>30 天）、共用设备、安全检查超期（>90 天）；61–90 天为「将到期」。',
      'P0：共用设备且检查超期，当天处置；命中任一风险为 P1；其余为 P2（安全）。',
      '所有处置走官方渠道（登录设备管理 / 改密 / 官方迁移），不监控他人设备、不破解登录。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微设备台账与登录安全分级报告');
  lines.push('');
  lines.push('> 处置一律走官方渠道；台账只覆盖自己团队的设备，不监控他人设备、不破解登录。');
  lines.push('');
  lines.push('| 设备 | 使用人 | 未登录(天) | 共用 | 检查(天) | 安全分级 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    lines.push(`| ${entry.device_code} | ${entry.owner_code} | ${entry.active_days_since_login} | ${entry.shared === 'yes' ? '是' : '否'} | ${entry.security_check_days} | ${entry.level} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  const s = result.summary;
  lines.push('');
  lines.push(`汇总：${s.total} 台设备；长期未登录 ${s.long_inactive_count} / 共用 ${s.shared_count} / 检查超期 ${s.overdue_check_count} / 将到期 ${s.due_soon_count}；P0 ${s.p0_count} / P1 ${s.p1_count} / P2 ${s.p2_count}。`);
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.device_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不监控他人设备、不破解登录、不绕过官方安全机制、不共享密码、不买卖账号；涉及账号盗用或财产损失时应立即走官方渠道并咨询专业人士。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseDeviceJson(trimmed);
  return parseDeviceCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/device-audit.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: device_code, owner_code, active_days_since_login, shared, security_check_days',
      'shared: yes 共用 / no 专用',
      '风险: 长期未登录>30天、共用设备、检查超期>90天；共用且超期 = P0',
      '只做台账分级与巡检建议，处置走官方渠道，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供设备台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeDevices(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[device-audit] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
