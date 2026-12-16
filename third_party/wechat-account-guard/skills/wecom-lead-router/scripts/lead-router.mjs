#!/usr/bin/env node
// 企微线索撞单与分配仲裁：只做手机号/公司名归一与重复分组的确定性计算，归属冲突由人工仲裁。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['lead_id', 'phone', 'company', 'channel', 'owner', 'claim_time'];

const COMPANY_SUFFIXES = ['股份有限公司', '有限责任公司', '有限公司', '集团公司', '集团', '公司', '厂', '部', '店'];

const RULE_LABELS = Object.freeze({
  ownerConflict: '同一客户被多个成员领取（撞单）',
  duplicateSameOwner: '同一客户重复录入（同一成员）',
  unidentifiable: '缺少手机号与公司名，无法查重',
});

const ACTIONS = Object.freeze({
  ownerConflict: '以最早领取时间为准归主，其余线索合并为同客户；撞单双方协商后人工仲裁确认',
  duplicateSameOwner: '同一成员的重复线索合并为一条，保留最早录入的作为主线索',
  unidentifiable: '补全手机号或公司名后再查重；补全前不参与分配',
});

export function normalizePhone(value) {
  return String(value || '').replace(/\D/g, '');
}

export function normalizeCompany(value) {
  let text = String(value || '').trim().replace(/\s+/g, '');
  let changed = true;
  while (changed) {
    changed = false;
    for (const suffix of COMPANY_SUFFIXES) {
      if (text.length > suffix.length && text.endsWith(suffix)) {
        text = text.slice(0, -suffix.length);
        changed = true;
      }
    }
  }
  return text;
}

function parseClaimTime(value, where) {
  const text = String(value || '').trim();
  if (!text) throw new Error(`${where} claim_time 为空`);
  const ms = Date.parse(text.replace(' ', 'T'));
  if (Number.isNaN(ms)) throw new Error(`${where} claim_time 无法解析：${text}`);
  return { text, ms };
}

function normalizeLeadRow(row, where) {
  const lead_id = String(row.lead_id || '').trim();
  if (!lead_id) throw new Error(`${where} lead_id 为空`);
  const phone = normalizePhone(row.phone);
  const company = normalizeCompany(row.company);
  const channel = String(row.channel || '').slice(0, 30).trim() || '未知';
  const owner = String(row.owner || '').trim();
  if (!owner) throw new Error(`${where} owner 为空`);
  const claim_time = parseClaimTime(row.claim_time, where);
  return { lead_id, phone, company, channel, owner, claim_time };
}

function checkRows(rows, options = {}) {
  const conflicts = [];
  const warnings = [];
  const byPhone = new Map();
  const byCompany = new Map();
  const unidentifiable = [];

  rows.forEach((row, index) => {
    if (row.phone) {
      const list = byPhone.get(row.phone) || [];
      list.push(index);
      byPhone.set(row.phone, list);
    }
    if (row.company) {
      const list = byCompany.get(row.company) || [];
      list.push(index);
      byCompany.set(row.company, list);
    }
    if (!row.phone && !row.company) unidentifiable.push(index + 1);
  });

  const parent = rows.map((_, index) => index);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[Math.max(ra, rb)] = Math.min(ra, rb);
  };
  for (const list of byPhone.values()) for (let i = 1; i < list.length; i += 1) union(list[0], list[i]);
  for (const list of byCompany.values()) for (let i = 1; i < list.length; i += 1) union(list[0], list[i]);

  const groups = new Map();
  rows.forEach((_, index) => {
    const root = find(index);
    const list = groups.get(root) || [];
    list.push(index);
    groups.set(root, list);
  });

  const duplicateCount = [...groups.values()].filter((list) => list.length > 1).length;

  for (const list of groups.values()) {
    if (list.length < 2) continue;
    const members = list.map((index) => ({ ...rows[index], row: index + 1 }));
    const owners = [...new Set(members.map((member) => member.owner))];
    const earliest = [...members].sort((a, b) => a.claim_time.ms - b.claim_time.ms)[0];
    const keys = [
      members[0].phone ? `手机号 ${members[0].phone}` : '',
      members[0].company ? `公司「${members[0].company}」` : '',
    ].filter(Boolean).join(' + ');
    if (owners.length > 1) {
      conflicts.push({
        rule: 'ownerConflict',
        label: RULE_LABELS.ownerConflict,
        lead_ids: members.map((member) => member.lead_id),
        owners,
        matched_by: keys || '未知',
        detail: `${members.map((member) => member.lead_id).join(' / ')}（${owners.join(' vs ')}）匹配：${keys || '未知'}；最早领取 ${earliest.owner}（${earliest.claim_time.text}）`,
        suggested_owner: earliest.owner,
        action: `建议归 ${earliest.owner}（最早领取）；${ACTIONS.ownerConflict}`,
      });
    } else {
      warnings.push({
        rule: 'duplicateSameOwner',
        label: RULE_LABELS.duplicateSameOwner,
        lead_ids: members.map((member) => member.lead_id),
        owner: owners[0],
        detail: `${members.map((member) => member.lead_id).join(' / ')} 均由 ${owners[0]} 领取，匹配：${keys || '未知'}`,
        action: ACTIONS.duplicateSameOwner,
      });
    }
  }

  if (unidentifiable.length) {
    warnings.push({
      rule: 'unidentifiable',
      label: RULE_LABELS.unidentifiable,
      rows: unidentifiable,
      detail: `${unidentifiable.length} 行缺手机号与公司名（行 ${unidentifiable.join(', ')}）`,
      action: ACTIONS.unidentifiable,
    });
  }

  const summary = { leads: rows.length, groups: groups.size, duplicates: duplicateCount, conflicts: conflicts.length };
  const channels = [];
  const channelMap = new Map();
  rows.forEach((row) => {
    const entry = channelMap.get(row.channel) || { channel: row.channel, leads: 0 };
    entry.leads += 1;
    channelMap.set(row.channel, entry);
  });
  for (const entry of channelMap.values()) channels.push(entry);

  return { conflicts, warnings, summary, channels, duplicateCount };
}

export function routeLeads(rows, options = {}) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const normalized = rows.map((row, index) => {
    if (row && row.claim_time && typeof row.claim_time === 'object' && typeof row.claim_time.ms === 'number') return row;
    return normalizeLeadRow(row, `第 ${index + 1} 行`);
  });
  const checked = checkRows(normalized, options);
  const grade = checked.conflicts.length ? 'red' : checked.warnings.length ? 'yellow' : 'green';
  const actions = [];
  for (const conflict of checked.conflicts) actions.push(conflict.action);
  for (const warning of checked.warnings) actions.push(warning.action);
  return {
    total: normalized.length,
    grade,
    conflicts: checked.conflicts,
    warnings: checked.warnings,
    summary: checked.summary,
    channels: checked.channels,
    actions: [...new Set(actions)],
    notes: [
      '查重口径：手机号（仅数字）或公司名（去「有限公司/集团」等后缀）任一相同即视为同一客户；归属冲突由人工仲裁，脚本只给建议。',
      '本脚本只做查重与仲裁建议，不做自动改派；分配调整请在企业微信管理后台或 CRM 中由管理员执行。',
      '线索表只保留必要字段，不要上传聊天记录或身份证号等敏感信息。',
    ],
  };
}

export function parseRouterCsv(text) {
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
    rows.push(normalizeLeadRow(row, `第 ${i + 1} 行`));
  }
  return rows;
}

export function parseRouterJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    return normalizeLeadRow(item, `第 ${index + 1} 条`);
  });
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 企微线索撞单与分配仲裁报告');
  lines.push('');
  lines.push('> 查重口径：手机号或公司名归一后相同即视为同一客户；归属冲突以最早领取为建议、人工仲裁确认。');
  lines.push('');
  lines.push(`总体：${result.total} 条线索，评级 ${result.grade}；撞单冲突 ${result.conflicts.length} 组，提示 ${result.warnings.length} 项。`);
  lines.push('');
  lines.push('| 渠道 | 线索数 |');
  lines.push('| --- | --- |');
  for (const entry of result.channels) {
    lines.push(`| ${entry.channel} | ${entry.leads} |`);
  }
  lines.push('');
  lines.push(`汇总：线索 ${result.summary.leads} 条，去重后客户 ${result.summary.groups} 个，重复线索 ${result.summary.duplicates} 组。`);
  if (result.conflicts.length) {
    lines.push('');
    lines.push('### 撞单冲突（需人工仲裁）');
    for (const conflict of result.conflicts) {
      lines.push(`- ${conflict.detail} → ${conflict.action}`);
    }
  }
  if (result.warnings.length) {
    lines.push('');
    lines.push('### 数据提示');
    for (const warning of result.warnings) {
      lines.push(`- ${warning.detail} → ${warning.action}`);
    }
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 分配调整动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不自动改派、不读取聊天内容；分配调整由管理员在企业微信管理后台或 CRM 执行；撞单责任划分走团队协商，不以本报告为最终结论。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseRouterJson(trimmed);
  return parseRouterCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/lead-router.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: lead_id, phone, company, channel, owner, claim_time',
      '查重口径: 手机号（仅数字）或公司名（去后缀）相同即同一客户；同一客户多成员领取 → 撞单冲突，建议归最早领取者，最终人工仲裁。',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供线索表 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = routeLeads(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[lead-router] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
