#!/usr/bin/env node
// 群发排期确定性计算：名单清洗 → 多号分批 → 频控校验 → 溢出提示。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['contact_id', 'tag', 'last_contact_days', 'subscribed'];
export const DEFAULT_CAP = 200;
export const MAX_CAP = 200;
export const MAX_DAYS = 14;
export const MAX_ACCOUNTS = 20;

// 联系人代号与账号代号同一规则：必须含小写字母，避免手机号/微信号混入。
const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;

function parseSubscribed(value) {
  const text = String(value === undefined ? '' : value).trim().toLowerCase();
  if (['1', 'true', 'yes', 'y', '是', '订阅'].includes(text)) return true;
  if (['0', 'false', 'no', 'n', '否', '退订'].includes(text)) return false;
  return null;
}

export function parseAudienceCsv(text) {
  const lines = String(text).replace(/^\uFEFF/, '').split(/\r?\n/).filter((line) => line.trim());
  if (lines.length < 2) throw new Error('CSV 至少需要表头和一行数据');
  const header = lines[0].split(',').map((cell) => cell.trim().toLowerCase());
  const missing = REQUIRED_COLUMNS.filter((col) => !header.includes(col));
  if (missing.length) throw new Error(`缺少必填列：${missing.join(', ')}`);
  const rows = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cells = lines[i].split(',').map((cell) => cell.trim());
    const raw = {};
    header.forEach((col, idx) => {
      raw[col] = cells[idx] === undefined ? '' : cells[idx];
    });
    rows.push(normalizeRow(raw, i + 1));
  }
  return rows;
}

export function parseAudienceJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map((item, index) => normalizeRow(item, index + 1));
}

function normalizeRow(raw, lineNo) {
  if (!raw || typeof raw !== 'object') throw new Error(`第 ${lineNo} 行不是对象`);
  const contactId = String(raw.contact_id || '').trim().toLowerCase();
  if (!CODE_RE.test(contactId)) {
    throw new Error(`第 ${lineNo} 行 contact_id 不合法：只能用小写字母、数字、下划线、短横线（必须含字母，不要用手机号/微信号）`);
  }
  const lastContactDays = Number(raw.last_contact_days);
  if (!Number.isFinite(lastContactDays) || lastContactDays < 0) {
    throw new Error(`第 ${lineNo} 行 last_contact_days 必须是非负数字`);
  }
  const subscribed = parseSubscribed(raw.subscribed);
  if (subscribed === null) {
    throw new Error(`第 ${lineNo} 行 subscribed 必须是 1/0、true/false、是/否`);
  }
  return {
    contact_id: contactId,
    tag: String(raw.tag || '').trim(),
    last_contact_days: lastContactDays,
    subscribed,
  };
}

export function parseAccounts(value) {
  const list = [];
  for (const raw of String(value || '').split(',')) {
    const id = raw.trim().toLowerCase();
    if (!id) continue;
    if (!CODE_RE.test(id)) throw new Error(`账号代号不合法：${id}（只能用小写字母、数字、下划线、短横线，必须含字母）`);
    if (!list.includes(id)) list.push(id);
  }
  if (!list.length) throw new Error('至少需要一个账号代号，例如 --accounts wx01,wx02');
  if (list.length > MAX_ACCOUNTS) throw new Error(`账号数超过上限 ${MAX_ACCOUNTS}`);
  return list;
}

function readInt(value, fallback, min, max, label) {
  if (value === undefined || value === true) return fallback;
  const num = Number(value);
  if (!Number.isInteger(num) || num < min || num > max) {
    throw new Error(`${label} 必须是 ${min}–${max} 的整数`);
  }
  return num;
}

export function buildPlan({ rows, accounts, days, cap, repeat = 1 }) {
  const capNo = readInt(cap, DEFAULT_CAP, 1, MAX_CAP, '--cap');
  const daysNo = readInt(days, 3, 1, MAX_DAYS, '--days');
  const repeatNo = readInt(repeat, 1, 1, 2, '--repeat');

  const seen = new Set();
  const excluded = [];
  const duplicates = [];
  const eligible = [];
  for (const row of rows) {
    if (!row.subscribed) {
      excluded.push({ contact_id: row.contact_id, reason: 'unsubscribed' });
      continue;
    }
    if (seen.has(row.contact_id)) {
      duplicates.push(row.contact_id);
      continue;
    }
    seen.add(row.contact_id);
    eligible.push(row);
  }
  eligible.sort((a, b) => a.last_contact_days - b.last_contact_days || a.contact_id.localeCompare(b.contact_id));

  const slots = [];
  for (let day = 1; day <= daysNo; day += 1) {
    for (const account of accounts) slots.push({ day, account_id: account, contacts: [] });
  }
  const capacity = slots.length * capNo;
  const firstPass = eligible.slice(0, capacity);
  let cursor = 0;
  for (const slot of slots) {
    slot.contacts = firstPass.slice(cursor, cursor + capNo);
    cursor += capNo;
    if (cursor >= firstPass.length) break;
  }

  const schedule = slots
    .filter((slot) => slot.contacts.length)
    .map((slot) => ({ ...slot, count: slot.contacts.length }));

  const unscheduled = eligible.slice(capacity).map((row) => row.contact_id);
  const warnings = [];
  if (unscheduled.length) {
    warnings.push(
      `容量不足：${unscheduled.length} 位联系人未排入。建议增加账号、延长天数（最多 ${MAX_DAYS} 天）或缩小名单，不要提高单号日发量。`,
    );
  }

  let followUps = [];
  if (repeatNo === 2) {
    const firstDayByContact = new Map();
    for (const slot of schedule) {
      for (const contact of slot.contacts) firstDayByContact.set(contact.contact_id, slot.day);
    }
    const remaining = new Map();
    for (const slot of slots) remaining.set(`${slot.day}:${slot.account_id}`, capNo - slot.contacts.length);
    followUps = [];
    for (const contact of firstPass) {
      const firstDay = firstDayByContact.get(contact.contact_id);
      if (firstDay === undefined) continue;
      const targetDay = firstDay + 2;
      if (targetDay > daysNo) continue;
      const slot = slots.find(
        (entry) => entry.day === targetDay && remaining.get(`${entry.day}:${entry.account_id}`) > 0,
      );
      if (!slot) continue;
      const bucketKey = `${slot.day}:${slot.account_id}`;
      let bucket = followUps.find((entry) => entry.day === slot.day && entry.account_id === slot.account_id);
      if (!bucket) {
        bucket = { day: slot.day, account_id: slot.account_id, contacts: [] };
        followUps.push(bucket);
      }
      bucket.contacts.push(contact.contact_id);
      remaining.set(bucketKey, remaining.get(bucketKey) - 1);
    }
    if (followUps.length) {
      warnings.push('已启用二次触达（repeat=2）：同人两次间隔 ≥2 天，每人本周最多 2 次。');
    } else {
      warnings.push('repeat=2 但计划内没有满足「间隔 ≥2 天且有余量」的时段，第二次触达未排入。');
    }
  }

  const tags = {};
  for (const contact of firstPass) {
    const tag = contact.tag || '未分组';
    tags[tag] = (tags[tag] || 0) + 1;
  }

  return {
    accounts,
    days: daysNo,
    cap: capNo,
    repeat: repeatNo,
    totals: {
      input: rows.length,
      eligible: eligible.length,
      scheduled: firstPass.length,
      excluded: excluded.length,
      duplicates: duplicates.length,
      unscheduled: unscheduled.length,
      follow_up: followUps.reduce((sum, entry) => sum + entry.contacts.length, 0),
      capacity,
      tag_split: tags,
    },
    schedule,
    follow_ups: followUps,
    excluded,
    duplicates,
    unscheduled,
    warnings,
    rules: [
      '每号每天 ≤ cap（默认 200，上限 200）；每人每周 ≤ repeat（1–2 次）。',
      '频控是自律参考值，不是平台官方阈值，也不保证任何账号结果。',
      '退订/豁免名单永久排除；群发由本人在微信客户端手动执行。',
    ],
  };
}

export function renderMarkdown(plan) {
  const lines = [];
  lines.push('## 群发排期表');
  lines.push('');
  lines.push(`账号 ${plan.accounts.length} 个 × ${plan.days} 天，单号日上限 ${plan.cap} 条；计划触达 ${plan.totals.scheduled} 位联系人。`);
  lines.push('');
  lines.push('| 日期 | 账号 | 人数 | 联系人代号 |');
  lines.push('| --- | --- | --- | --- |');
  for (const slot of plan.schedule) {
    lines.push(`| 第 ${slot.day} 天 | ${slot.account_id} | ${slot.count} | ${slot.contacts.map((c) => c.contact_id).join(', ')} |`);
  }
  if (plan.follow_ups.length) {
    lines.push('');
    lines.push('### 二次触达（间隔 ≥2 天）');
    lines.push('');
    for (const entry of plan.follow_ups) {
      lines.push(`- 第 ${entry.day} 天 · ${entry.account_id}：${entry.contacts.join(', ')}`);
    }
  }
  if (plan.excluded.length) {
    lines.push('');
    lines.push(`### 已排除（退订/豁免）${plan.excluded.length} 位`);
    lines.push('');
    lines.push(plan.excluded.map((entry) => entry.contact_id).join(', '));
  }
  if (plan.unscheduled.length) {
    lines.push('');
    lines.push(`### 未排入 ${plan.unscheduled.length} 位`);
    lines.push('');
    lines.push(plan.unscheduled.join(', '));
  }
  lines.push('');
  lines.push('### 规则与提醒');
  lines.push('');
  for (const rule of plan.rules) lines.push(`- ${rule}`);
  for (const warning of plan.warnings) lines.push(`- ⚠ ${warning}`);
  lines.push('');
  lines.push('> 频控是行业自律参考值，非平台官方标准；请本人在微信客户端手动发送，不使用任何自动群发工具。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseAudienceJson(trimmed);
  return parseAudienceCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/broadcast-plan.mjs --input <csv|json> --accounts wx01,wx02 [--days 3] [--cap 200] [--repeat 1|2] [--out plan.md] [--json]',
      '',
      '--cap     每号每天上限，1–200，默认 200（自律参考值，非平台官方阈值）',
      '--days    排期天数，1–14，默认 3',
      '--repeat  每人本周触达次数，1–2，默认 1；2 时两次间隔 ≥2 天',
      '退订/豁免（subscribed=0）永久排除；只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供名单 CSV 或 JSON 文件');
  if (!flags.accounts) fail('缺少 --accounts；例如 --accounts wx01,wx02');
  try {
    const rows = readInput(String(flags.input));
    const accounts = parseAccounts(flags.accounts);
    const plan = buildPlan({
      rows,
      accounts,
      days: flags.days,
      cap: flags.cap,
      repeat: flags.repeat,
    });
    if (flags['out']) fs.writeFileSync(String(flags['out']), renderMarkdown(plan), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...plan });
    } else {
      process.stdout.write(renderMarkdown(plan));
      if (flags['out']) process.stderr.write(`[broadcast-plan] 排期已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
