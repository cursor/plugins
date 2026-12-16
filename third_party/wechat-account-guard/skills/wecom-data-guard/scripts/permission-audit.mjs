#!/usr/bin/env node
// 企微权限矩阵风险审计：只做权限台账的风险规则判定；不做会话监控。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['staff', 'role', 'export_scope', 'can_forward', 'can_download', 'watermark', 'review_days'];

export const BENCHMARKS = Object.freeze({ reviewLimit: 180 });

const EXTERNAL_ROLE_PATTERN = /外包|外部|供应商|实习|兼职/;

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function normalizeScope(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (['all', '全部', '全量'].includes(value)) return 'all';
  if (['partial', '部分', '受限'].includes(value)) return 'partial';
  if (['none', '无', '禁止', '不允许'].includes(value)) return 'none';
  return 'unknown';
}

function normalizeYesNo(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (['yes', '是', '开启', '已开启', '开', '允许'].includes(value)) return 'yes';
  if (['no', '否', '关闭', '未开启', '关', '不允许'].includes(value)) return 'no';
  return 'unknown';
}

function parseRow(item, index) {
  const staff = String(item.staff || '').slice(0, 40).trim();
  if (!staff) throw new Error(`第 ${index + 1} 条 staff 为空`);
  const reviewDays = Number(item.review_days);
  if (!isNonNegativeInt(reviewDays)) throw new Error(`第 ${index + 1} 条 review_days 不是非负整数`);
  return {
    staff,
    role: String(item.role || '').slice(0, 40).trim() || '未登记',
    export_scope: normalizeScope(item.export_scope),
    can_forward: normalizeYesNo(item.can_forward),
    can_download: normalizeYesNo(item.can_download),
    watermark: normalizeYesNo(item.watermark),
    review_days: reviewDays,
  };
}

export function parsePermissionCsv(text) {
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

export function parsePermissionJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map(parseRow);
}

export function auditStaff(row) {
  const reasons = [];
  let level = 'none';
  const isExternal = EXTERNAL_ROLE_PATTERN.test(row.role);
  if (row.export_scope === 'all' && row.watermark === 'no') {
    reasons.push('全量导出且无水印');
    level = 'high';
  }
  if (isExternal && row.export_scope !== 'none' && row.export_scope !== 'unknown') {
    reasons.push('外部角色有导出权限');
    level = 'high';
  }
  if (row.can_forward === 'yes' && row.can_download === 'yes' && row.export_scope === 'all') {
    reasons.push('转发+下载+全量导出同时开启');
    level = 'high';
  }
  if (row.can_download === 'yes' && row.watermark === 'no' && level !== 'high') {
    reasons.push('无水印下载');
    level = 'mid';
  }
  if (row.review_days > BENCHMARKS.reviewLimit && level === 'none') {
    reasons.push(`复核超 ${BENCHMARKS.reviewLimit} 天`);
    level = 'mid';
  }
  if (row.export_scope === 'unknown') reasons.push('导出范围待确认');
  if (row.can_forward === 'unknown') reasons.push('转发权限待确认');
  if (row.can_download === 'unknown') reasons.push('下载权限待确认');
  if (row.watermark === 'unknown') reasons.push('水印状态待确认');
  return { level, reasons };
}

export function analyzePermission(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的权限数据行');
  const staff = rows.map((row) => {
    const audit = auditStaff(row);
    return {
      ...row,
      ...audit,
      reviewed: row.review_days <= BENCHMARKS.reviewLimit,
    };
  });
  const total = staff.length;
  const highList = staff.filter((row) => row.level === 'high');
  const midList = staff.filter((row) => row.level === 'mid');
  const reviewedCount = staff.filter((row) => row.reviewed).length;
  const coverage = total ? Math.round((reviewedCount / total) * 1000) / 10 : 0;
  let grade = 'green';
  if (highList.length) grade = 'red';
  else if (midList.length >= 2) grade = 'yellow';
  const actions = [];
  const noWatermarkAll = staff.filter((row) => row.export_scope === 'all' && row.watermark === 'no');
  if (noWatermarkAll.length) actions.push(`${noWatermarkAll.length} 个账号全量导出且无水印：先加水印或降为部分导出`);
  const externalExport = staff.filter((row) => EXTERNAL_ROLE_PATTERN.test(row.role) && row.export_scope !== 'none' && row.export_scope !== 'unknown');
  if (externalExport.length) actions.push(`${externalExport.length} 个外部角色账号有导出权限：立即回收`);
  const stale = staff.filter((row) => row.review_days > BENCHMARKS.reviewLimit);
  if (stale.length) actions.push(`${stale.length} 个账号复核超 ${BENCHMARKS.reviewLimit} 天：排进季度复审`);
  const unknownScope = staff.filter((row) => row.export_scope === 'unknown');
  if (unknownScope.length) actions.push(`${unknownScope.length} 个账号导出范围待确认：与 IT 核对后补录`);
  if (grade === 'green') actions.push('权限台账健康：保持季度复审与离职当日回收');
  return {
    staff,
    total,
    high_count: highList.length,
    mid_count: midList.length,
    review_coverage: coverage,
    grade,
    actions,
    notes: [
      '风险判定与复核阈值（180 天）为启发式自查口径，不是企业微信官方标准。',
      '高危：全量导出且无水印、外部角色有导出权限、转发+下载+全量导出同时开启；中危：无水印下载、复核超期。',
      '权限配置在官方体系内由 IT 执行；只审计配置与导出记录，不做会话监控；权限变更由信息安全负责人确认。',
    ],
  };
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 权限矩阵风险审计');
  lines.push('');
  lines.push(`> 高危 ${result.high_count}、中危 ${result.mid_count}（${result.grade}）；审计覆盖率 ${result.review_coverage}%。`);
  lines.push('');
  lines.push('| 成员 | 角色 | 导出范围 | 转发 | 下载 | 水印 | 复核天数 | 风险 | 原因 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const row of result.staff) {
    lines.push(
      `| ${row.staff} | ${row.role} | ${row.export_scope} | ${row.can_forward} | ${row.can_download} | ${row.watermark} | ${row.review_days} | ${row.level} | ${row.reasons.join('；') || '—'} |`,
    );
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 整改动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：权限配置在官方体系内由 IT 执行；只审计配置与导出记录，不做会话监控，不承诺整改结果。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parsePermissionJson(trimmed);
  return parsePermissionCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/permission-audit.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: staff, role, export_scope, can_forward, can_download, watermark, review_days',
      '高危: 全量导出无水印 / 外部角色有导出 / 转发+下载+全量导出；中危: 无水印下载、复核超 180 天',
      '分级: 高危 ≥1 红；中危 ≥2 黄；否则绿',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供权限台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzePermission(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[permission-audit] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
