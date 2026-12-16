#!/usr/bin/env node
// 企微 SCRM 选型加权评分：只做四项加权算术与尽调标记；不背书服务商。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['vendor', 'func_score', 'service_score', 'security_score', 'price_score', 'demo_done', 'refs_checked'];

export const WEIGHTS = Object.freeze({ func: 0.35, service: 0.25, security: 0.2, price: 0.2 });

function isScore(value) {
  return Number.isInteger(value) && value >= 0 && value <= 100;
}

function normalizeYesNo(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (['yes', '是', '可', '已', '已完成', 'y'].includes(value)) return 'yes';
  if (['no', '否', '未', '未完成', 'n'].includes(value)) return 'no';
  return 'unknown';
}

function parseRow(item, index) {
  const vendor = String(item.vendor || '').slice(0, 60).trim();
  if (!vendor) throw new Error(`第 ${index + 1} 条 vendor 为空`);
  const scores = {};
  for (const col of ['func_score', 'service_score', 'security_score', 'price_score']) {
    const value = Number(item[col]);
    if (!isScore(value)) throw new Error(`第 ${index + 1} 条 ${col} 不是 0–100 整数`);
    scores[col] = value;
  }
  return {
    vendor,
    ...scores,
    demo_done: normalizeYesNo(item.demo_done),
    refs_checked: normalizeYesNo(item.refs_checked),
  };
}

export function parseVendorCsv(text) {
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

export function parseVendorJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

export function weightedScore(row) {
  const raw = row.func_score * WEIGHTS.func
    + row.service_score * WEIGHTS.service
    + row.security_score * WEIGHTS.security
    + row.price_score * WEIGHTS.price;
  return Math.round(raw * 10) / 10;
}

export function analyzeVendor(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的候选数据行');
  const vendors = rows.map((row) => {
    const total = weightedScore(row);
    const flags = [];
    if (row.demo_done !== 'yes') flags.push('演示未完成');
    if (row.refs_checked !== 'yes') flags.push('客户访谈未完成');
    const ddIncomplete = row.demo_done !== 'yes' || row.refs_checked !== 'yes';
    return {
      ...row,
      demo_done: row.demo_done === 'unknown' ? 'no' : row.demo_done,
      refs_checked: row.refs_checked === 'unknown' ? 'no' : row.refs_checked,
      weighted_total: total,
      dd_incomplete: ddIncomplete,
      flags,
    };
  });
  const eligible = vendors.filter((row) => !row.dd_incomplete);
  const ranked = [...eligible].sort((a, b) => b.weighted_total - a.weighted_total);
  const firstChoice = ranked.length ? ranked[0] : null;
  let grade = 'green';
  if (!eligible.length) grade = 'red';
  else if (vendors.some((row) => row.dd_incomplete)) grade = 'yellow';
  const actions = [];
  const incomplete = vendors.filter((row) => row.dd_incomplete);
  if (incomplete.length) actions.push(`${incomplete.length} 个候选尽调未完成：先补演示或客户访谈，再参与终选排名`);
  const lowSecurity = vendors.filter((row) => row.security_score < 70);
  if (lowSecurity.length) actions.push(`${lowSecurity.length} 个候选安全分偏低：重点核数据归属、导出能力与退出条款`);
  const firstLabel = firstChoice ? firstChoice.vendor : null;
  if (firstChoice) {
    actions.push(`尽调完成候选中加权最高：${firstChoice.vendor}（${firstChoice.weighted_total} 分）——结论上会由采购与负责人确认`);
  } else {
    actions.push('所有候选尽调未完成：补齐尽调后再出终选结论');
  }
  actions.push('价格分只反映性价比评分；真实报价按许可、坐席、接口、实施、维护逐项另列对比');
  return {
    vendors: [...vendors].sort((a, b) => b.weighted_total - a.weighted_total),
    first_choice: firstLabel,
    grade,
    weights: WEIGHTS,
    actions,
    notes: [
      '权重（功能 35%、服务 25%、安全 20%、价格 20%）为启发式默认值，可按企业需求调整。',
      '加权总分 = 功能 × 35% + 服务 × 25% + 安全 × 20% + 价格 × 20%；尽调未完成候选不进入终选推荐。',
      '评分仅为内部参考；不背书服务商、不收返点、不承诺选型结果，签约由采购确认。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## SCRM 选型加权评分');
  lines.push('');
  lines.push(`> 首选（尽调完成且加权最高）：${result.first_choice || '暂无（尽调未完成）'}；整体 ${result.grade}。`);
  lines.push('');
  lines.push('| 服务商 | 功能 | 服务 | 安全 | 价格 | 加权总分 | 尽调 | 标记 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const row of result.vendors) {
    lines.push(
      `| ${row.vendor} | ${row.func_score} | ${row.service_score} | ${row.security_score} | ${row.price_score} | ${row.weighted_total} | ${row.dd_incomplete ? '未完成' : '完成'} | ${row.flags.join('；') || '—'} |`,
    );
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 推进动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：评分仅为内部参考；不背书服务商、不收返点、不做代运营保效果类背书，签约由采购确认。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseVendorJson(trimmed);
  return parseVendorCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/vendor-score.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: vendor, func_score, service_score, security_score, price_score, demo_done, refs_checked',
      '评分列 0–100 整数；demo_done/refs_checked 为 yes/no（可/否 别名均可）',
      '权重: 功能 35% + 服务 25% + 安全 20% + 价格 20%；尽调未完成不进终选',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供候选评分 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeVendor(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[vendor-score] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
