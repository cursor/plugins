#!/usr/bin/env node
// 企微销售跟进停滞诊断：只做阶段停留与断层算术，不做成交预测。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['customer', 'stage', 'stage_days', 'last_touch_days', 'next_action'];

export const STALL_CAPS = Object.freeze({ lead: 14, interest: 14, proposal: 21, deal: 30 });

export const BENCHMARKS = Object.freeze({ red: 30, yellow: 10 });

const STAGE_LABELS = Object.freeze({
  lead: '潜在',
  interest: '意向',
  proposal: '方案',
  deal: '成交',
});

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function normalizeStage(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (['潜在', 'lead'].includes(value)) return 'lead';
  if (['意向', 'interest'].includes(value)) return 'interest';
  if (['方案', 'proposal'].includes(value)) return 'proposal';
  if (['成交', 'deal'].includes(value)) return 'deal';
  return 'unknown';
}

function parseRow(item, index) {
  const customer = String(item.customer || '').slice(0, 60).trim();
  if (!customer) throw new Error(`第 ${index + 1} 条 customer 为空`);
  const stageDays = Number(item.stage_days);
  if (!isNonNegativeInt(stageDays)) throw new Error(`第 ${index + 1} 条 stage_days 不是非负整数`);
  const lastTouch = Number(item.last_touch_days);
  if (!isNonNegativeInt(lastTouch)) throw new Error(`第 ${index + 1} 条 last_touch_days 不是非负整数`);
  return {
    customer,
    stage: normalizeStage(item.stage),
    stage_days: stageDays,
    last_touch_days: lastTouch,
    next_action: String(item.next_action || '').slice(0, 120).trim(),
  };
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
    rows.push(parseRow(row, i - 1));
  }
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
  return data.map(parseRow);
}

export function isStalled(stage, stageDays) {
  const cap = STALL_CAPS[stage];
  if (!cap) return false;
  return stageDays > cap;
}

export function analyzeFollowup(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的跟进数据行');
  const customers = rows.map((row) => {
    const cap = STALL_CAPS[row.stage] ?? null;
    const stalled = isStalled(row.stage, row.stage_days);
    const gap = row.last_touch_days >= 7;
    const warns = [];
    if (stalled) warns.push(`停留超阶段上限 ${cap} 天`);
    if (gap) warns.push(`断层 ${row.last_touch_days} 天未跟进`);
    if (!row.next_action) warns.push('下一步动作缺失');
    if (row.stage === 'unknown') warns.push('阶段待归类');
    return {
      ...row,
      stage_label: row.stage === 'unknown' ? '待归类' : STAGE_LABELS[row.stage],
      stage_cap: cap,
      stalled,
      gap,
      warns,
    };
  });
  const total = customers.length;
  const stalledCount = customers.filter((row) => row.stalled).length;
  const stalledRatio = Math.round((stalledCount / total) * 1000) / 10;
  const timelyCount = customers.filter((row) => row.last_touch_days < 7).length;
  const timelyRate = Math.round((timelyCount / total) * 1000) / 10;
  let grade = 'green';
  if (stalledRatio > BENCHMARKS.red) grade = 'red';
  else if (stalledRatio > BENCHMARKS.yellow) grade = 'yellow';
  const actions = [];
  const stalledList = customers.filter((row) => row.stalled);
  if (stalledList.length) actions.push(`${stalledList.length} 个客户停滞：按阶段给下一步动作（潜在→建联破冰，意向→案例与异议应对，方案→报价确认，成交→合同与回款节点）`);
  const gapList = customers.filter((row) => row.gap);
  if (gapList.length) actions.push(`${gapList.length} 个客户断层 ≥7 天：本周排触达，换角度不连续追问`);
  const noAction = customers.filter((row) => !row.next_action);
  if (noAction.length) actions.push(`${noAction.length} 个客户缺下一步动作：每客户一条可执行动作与时点`);
  const unknownStage = customers.filter((row) => row.stage === 'unknown');
  if (unknownStage.length) actions.push(`${unknownStage.length} 个客户阶段未归类：按潜在/意向/方案/成交四阶段重新标注`);
  if (grade === 'green') actions.push('跟进节奏健康：保持周度复盘停滞与断层清单');
  return {
    customers,
    total,
    stalled_count: stalledCount,
    stalled_ratio: stalledRatio,
    timely_rate: timelyRate,
    grade,
    actions,
    notes: [
      '停滞上限（潜在/意向 14、方案 21、成交 30 天）与断层阈值（7 天）为启发式自查口径，不是企业微信官方标准。',
      '停滞 = 阶段停留超过上限；断层 = 距上次跟进 ≥7 天；及时率 = 距上次跟进 <7 天的客户占比。',
      '价格与账期承诺由销售与负责人确认，本工具不做成交预测。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 销售跟进停滞诊断');
  lines.push('');
  lines.push(`> 停滞占比 ${result.stalled_ratio}%（${result.grade}）；阈值 >30 红、10–30 黄；及时率 ${result.timely_rate}%。`);
  lines.push('');
  lines.push('| 客户 | 阶段 | 停留 | 上限 | 距上次 | 下一步 | 警告 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const row of result.customers) {
    lines.push(
      `| ${row.customer} | ${row.stage_label} | ${row.stage_days} | ${row.stage_cap ?? '—'} | ${row.last_touch_days} | ${row.next_action || '—'} | ${row.warns.join('；') || '—'} |`,
    );
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 教练动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：价格与账期承诺由销售与负责人确认；不做成交预测，不替代 CRM。');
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
      '用法: node scripts/followup-sop.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: customer, stage, stage_days, last_touch_days, next_action',
      '阶段: 潜在/意向/方案/成交（lead/interest/proposal/deal 别名均可）',
      '停滞上限: 潜在/意向 14、方案 21、成交 30 天；断层 = 距上次 ≥7 天；停滞占比 >30 红 / 10–30 黄',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供跟进台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeFollowup(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[followup-sop] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
