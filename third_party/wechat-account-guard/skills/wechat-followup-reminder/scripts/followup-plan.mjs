#!/usr/bin/env node
// 跟进到期雷达：只做到期分区、优先级与日程建议，不自动群发、不批量私信、不自动催收。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['cust_code', 'stage', 'due_in_days', 'amount_yuan', 'last_touch_days'];
export const STAGES = ['renew', 'followup', 'callback', 'repeat'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,5}$/;
const AMOUNT_RE = /^\d{1,9}(\.\d{1,2})?$/;

export function zoneOf(dueInDays) {
  if (dueInDays <= 3) return 'urgent';
  if (dueInDays <= 7) return 'this_week';
  return 'later';
}

export function riskTypesOf(entry) {
  const risks = [];
  if (entry.due_in_days === 0) risks.push('今日到期');
  if (entry.due_in_days >= 1 && entry.due_in_days <= 3) risks.push('三日内到期');
  if (entry.last_touch_days > 30) risks.push('长期未触达');
  if (entry.amount_yuan >= 5000) risks.push('大额');
  return risks;
}

export function priorityOf(entry) {
  if (entry.due_in_days <= 3 && entry.amount_yuan >= 1000) return 'P0';
  if (entry.due_in_days <= 3 || entry.last_touch_days > 30 || entry.amount_yuan >= 5000) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.priority === 'P0') actions.push('今天联系：说明事项与到期时间，给出解决方案；完成后登记结果');
  if (entry.zone === 'urgent' && entry.priority !== 'P0') actions.push('今明两天完成提醒，给出续费或服务出口');
  if (entry.zone === 'this_week') actions.push('排进本周日程，到期前 3 天自动升级为紧急');
  if (entry.zone === 'later') actions.push('进入 7 天后日程，到期前 3 天再触达');
  if (entry.risks.includes('长期未触达')) actions.push('先判断需求是否还在，用低成本内容触达，不硬催');
  if (entry.risks.includes('大额')) actions.push('由负责人一对一跟进，双人核对金额与到期日');
  return actions;
}

function parseInt0(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!INT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为 0–99999 的整数天数`);
  return Number(text);
}

function parseAmount(value, index) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!AMOUNT_RE.test(text)) throw new Error(`第 ${index} 行 amount_yuan 需为金额数字（最多两位小数，不带单位）`);
  return Math.round(Number(text) * 100) / 100;
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 cust_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 cust_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 cust_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const cust_code = normalizeCode(row.cust_code, index);
  const stage = String(row.stage || '').trim().toLowerCase();
  if (!STAGES.includes(stage)) throw new Error(`第 ${index} 行 stage 必须是 ${STAGES.join('/')} 之一`);
  const due_in_days = parseInt0(row.due_in_days, index, 'due_in_days');
  const amount_yuan = parseAmount(row.amount_yuan, index);
  const last_touch_days = parseInt0(row.last_touch_days, index, 'last_touch_days');
  return { cust_code, stage, due_in_days, amount_yuan, last_touch_days };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.cust_code)) dup.add(row.cust_code);
    seen.add(row.cust_code);
  }
  if (dup.size) throw new Error(`cust_code 重复，一个跟进事项一行：${[...dup].join(', ')}`);
}

export function parseFollowupCsv(text) {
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

export function parseFollowupJson(text) {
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

export function analyzeFollowup(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const risks = riskTypesOf(entry);
    const zone = zoneOf(entry.due_in_days);
    const completed = { ...entry, risks, zone };
    const priority = priorityOf(completed);
    return { ...completed, priority, actions: actionsFor({ ...completed, priority }) };
  });
  const count = (fn) => items.filter(fn).length;
  const amountTotal = Math.round(items.reduce((sum, item) => sum + item.amount_yuan, 0) * 100) / 100;
  return {
    items,
    summary: {
      total: items.length,
      urgent_count: count((i) => i.zone === 'urgent'),
      this_week_count: count((i) => i.zone === 'this_week'),
      later_count: count((i) => i.zone === 'later'),
      today_count: count((i) => i.due_in_days === 0),
      untouched_count: count((i) => i.last_touch_days > 30),
      large_count: count((i) => i.amount_yuan >= 5000),
      amount_total: amountTotal,
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      '到期雷达：距到期 ≤3 天紧急、4–7 天本周、>7 天排期；到期前 3 天自动升级。',
      'P0：到期 ≤3 天且金额 ≥1000 元；P1：到期 ≤3 天、或 >30 天未触达、或金额 ≥5000 元；P2：健康事项。',
      '只输出优先级与日程建议，不自动群发、不批量私信、不自动催收。',
    ],
  };
}

const STAGE_LABEL = { renew: '续费', followup: '跟进', callback: '回访', repeat: '复购' };
const ZONE_LABEL = { urgent: '紧急', this_week: '本周', later: '排期' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微跟进到期雷达与 7 天日程');
  lines.push('');
  lines.push('> 到期雷达只做优先级排序，跟进动作由人执行；不自动群发、不批量私信、不自动催收。');
  lines.push('');
  lines.push('| 客户代号 | 事项 | 到期(天) | 金额(元) | 最近触达(天) | 分区 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    lines.push(`| ${entry.cust_code} | ${STAGE_LABEL[entry.stage]} | ${entry.due_in_days} | ${entry.amount_yuan.toFixed(2)} | ${entry.last_touch_days} | ${ZONE_LABEL[entry.zone]} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  lines.push('');
  lines.push(`汇总：${result.summary.total} 项跟进；紧急 ${result.summary.urgent_count}（今日到期 ${result.summary.today_count}）/ 本周 ${result.summary.this_week_count} / 排期 ${result.summary.later_count}；金额合计 ${result.summary.amount_total.toFixed(2)} 元；长期未触达 ${result.summary.untouched_count} 项、大额 ${result.summary.large_count} 项；P0 ${result.summary.p0_count} / P1 ${result.summary.p1_count} / P2 ${result.summary.p2_count}。`);
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.cust_code}（${entry.priority} / ${ZONE_LABEL[entry.zone]} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不自动群发提醒、不批量私信、不自动催收、不使用虚假紧迫话术；催缴类事务以合同与服务条款为准，涉及欠款纠纷时应咨询专业人士。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseFollowupJson(trimmed);
  return parseFollowupCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/followup-plan.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: cust_code, stage, due_in_days, amount_yuan, last_touch_days',
      'stage: renew 续费 / followup 跟进 / callback 回访 / repeat 复购',
      '到期雷达: ≤3 天紧急 / 4–7 天本周 / >7 天排期；P0 = 到期≤3天且金额≥1000元',
      '只做确定性分级与日程建议，不自动群发、不批量私信、不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供跟进台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeFollowup(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[followup-plan] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
