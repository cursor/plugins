#!/usr/bin/env node
// 企微认证年审日历：只做到期天数与状态分级算术，不代办认证。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['cert_name', 'cert_type', 'expire_date', 'owner'];

const STATUS_LABELS = Object.freeze({
  expired: '已过期',
  urgent: '紧急（≤30 天）',
  warn: '预警（≤90 天）',
  ok: '正常',
  unknown: '日期待核对',
});

function parseRow(item, index) {
  const certName = String(item.cert_name || '').slice(0, 60).trim();
  if (!certName) throw new Error(`第 ${index + 1} 条 cert_name 为空`);
  return {
    cert_name: certName,
    cert_type: String(item.cert_type || '').slice(0, 40).trim(),
    expire_date: String(item.expire_date || '').trim(),
    owner: String(item.owner || '').slice(0, 40).trim(),
  };
}

export function parseCertCsv(text) {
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

export function parseCertJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

function startOfDay(dateStr) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || '').trim());
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return null;
  return date;
}

export function daysLeftOf(expireDate, todayStr) {
  const expire = startOfDay(expireDate);
  const today = startOfDay(todayStr);
  if (!expire || !today) return null;
  return Math.ceil((expire.getTime() - today.getTime()) / 86400000);
}

export function statusOf(days) {
  if (days === null) return 'unknown';
  if (days < 0) return 'expired';
  if (days <= 30) return 'urgent';
  if (days <= 90) return 'warn';
  return 'ok';
}

export function analyzeCert(rows, todayStr) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的证照数据行');
  const today = startOfDay(todayStr);
  if (!today) throw new Error('today 参数需要 YYYY-MM-DD 格式');
  const items = rows.map((row) => {
    const days = daysLeftOf(row.expire_date, todayStr);
    const status = statusOf(days);
    return {
      ...row,
      days_left: days,
      status,
      status_label: STATUS_LABELS[status],
      owner_missing: !row.owner,
    };
  });
  const order = { expired: 0, urgent: 1, unknown: 2, warn: 3, ok: 4 };
  items.sort((a, b) => (order[a.status] - order[b.status]) || ((a.days_left ?? 0) - (b.days_left ?? 0)));
  const expiredCount = items.filter((item) => item.status === 'expired').length;
  const urgentCount = items.filter((item) => item.status === 'urgent').length;
  const warnCount = items.filter((item) => item.status === 'warn').length;
  const unknownCount = items.filter((item) => item.status === 'unknown').length;
  let overall = 'green';
  if (expiredCount || urgentCount) overall = 'red';
  else if (warnCount || unknownCount) overall = 'yellow';
  const actions = [];
  if (expiredCount) actions.push(`${expiredCount} 张证照已过期：立即评估业务影响，走官方换证或重新认证流程`);
  if (urgentCount) actions.push(`${urgentCount} 张证照 ≤30 天到期：本周启动年审材料准备，责任人到人`);
  if (warnCount) actions.push(`${warnCount} 张证照 ≤90 天到期：提前 30 天排期材料清单（执照、行业资质、盖章）`);
  if (unknownCount) actions.push(`${unknownCount} 张证照日期无法解析：人工核对后补录`);
  if (overall === 'green') actions.push('全部证照正常：维持季度巡检年审日历');
  return {
    items,
    today: todayStr,
    expired_count: expiredCount,
    urgent_count: urgentCount,
    warn_count: warnCount,
    unknown_count: unknownCount,
    overall,
    actions,
    notes: [
      '紧急（≤30 天）与预警（≤90 天）阈值为启发式口径，官方年审时限以认证要求为准。',
      '剩余天数 =（到期日 − 今天）向上取整；日期无法解析标记 unknown。',
      '材料提交与盖章由企业确认，本工具不代办认证。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 认证年审日历');
  lines.push('');
  lines.push(`> 截至 ${result.today}：已过期 ${result.expired_count}、紧急 ${result.urgent_count}、预警 ${result.warn_count}、待核对 ${result.unknown_count}。`);
  lines.push('');
  lines.push('| 证照 | 类型 | 到期日 | 剩余天数 | 状态 | 责任人 |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  for (const item of result.items) {
    lines.push(
      `| ${item.cert_name} | ${item.cert_type || '—'} | ${item.expire_date || '—'} | ${item.days_left ?? '—'} | ${item.status_label} | ${item.owner || '未登记'} |`,
    );
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 推进动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：材料提交与盖章由企业确认；不代办认证，不承诺年审通过结果。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseCertJson(trimmed);
  return parseCertCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/cert-calendar.mjs --input <csv|json> [--today YYYY-MM-DD] [--out report.md] [--json]',
      '',
      'CSV 必填列: cert_name, cert_type, expire_date, owner',
      '状态: <0 已过期 / ≤30 紧急 / ≤90 预警 / 其余正常（启发式）',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供证照日历 CSV 或 JSON 文件');
  const today = String(flags.today || new Date().toISOString().slice(0, 10));
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeCert(rows, today);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[cert-calendar] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
