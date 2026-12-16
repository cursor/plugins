#!/usr/bin/env node
// 投放批次诊断：只做漏斗计算与素材合规标记，不刷量加粉、不做虚假素材、不绕过审核。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['batch_code', 'leads', 'contacted', 'within_5min', 'qualified', 'material_check'];
export const MATERIAL_VALUES = ['pass', 'pending', 'fail'];

export const CONTACT_RATE_MIN = 0.6;
export const FAST_RATE_MIN = 0.8;
export const QUALIFY_RATE_MIN = 0.1;

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const INT_RE = /^\d{1,7}$/;

const round1 = (n) => Math.round(n * 10) / 10;

export function ratesOf(entry) {
  const r = (part, total) => (total > 0 ? round1((part / total) * 100) : null);
  return {
    contact_rate: r(entry.contacted, entry.leads),
    fast_rate: r(entry.within_5min, entry.contacted),
    qualify_rate: r(entry.qualified, entry.contacted),
  };
}

export function riskTypesOf(entry) {
  const risks = [];
  const { contact_rate, fast_rate, qualify_rate } = ratesOf(entry);
  if (entry.leads > 0 && contact_rate !== null && contact_rate / 100 < CONTACT_RATE_MIN) risks.push('触达不足');
  if (entry.contacted > 0 && fast_rate !== null && fast_rate / 100 < FAST_RATE_MIN) risks.push('首响偏慢');
  if (entry.contacted > 0 && qualify_rate !== null && qualify_rate / 100 < QUALIFY_RATE_MIN) risks.push('转化偏低');
  if (entry.material_check === 'fail') risks.push('素材不合规');
  return risks;
}

export function priorityOf(entry) {
  if (entry.material_check === 'fail') return 'P0';
  if (riskTypesOf(entry).length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.material_check === 'fail') actions.push('当天下架不合规素材，整改后重新送审；对照素材合规检查表复查');
  if (entry.material_check === 'pending') actions.push('当天完成素材审查后再放量，不带病投放');
  if (entry.risks.includes('触达不足')) actions.push('核对线索清洗规则与分配时效：无效线索剔除留痕、有效线索当天分配到人');
  if (entry.risks.includes('首响偏慢')) actions.push('承接排班与提醒核查：新线索 5 分钟内首响，超时原因当日复盘');
  if (entry.risks.includes('转化偏低')) actions.push('检查开场话术与线索质量：区分渠道差异，先修话术再谈放量');
  if (!entry.risks.length && entry.material_check !== 'pending') actions.push('保持承接节奏，按批次复盘漏斗');
  return actions;
}

function parseInt0(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!INT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为非负整数`);
  return Number(text);
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 batch_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 batch_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 batch_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const batch_code = normalizeCode(row.batch_code, index);
  const leads = parseInt0(row.leads, index, 'leads');
  const contacted = parseInt0(row.contacted, index, 'contacted');
  const within_5min = parseInt0(row.within_5min, index, 'within_5min');
  const qualified = parseInt0(row.qualified, index, 'qualified');
  const material_check = String(row.material_check || '').trim().toLowerCase();
  if (!MATERIAL_VALUES.includes(material_check)) throw new Error(`第 ${index} 行 material_check 必须是 ${MATERIAL_VALUES.join('/')} 之一`);
  if (contacted > leads) throw new Error(`第 ${index} 行 contacted 不能大于 leads`);
  if (within_5min > contacted) throw new Error(`第 ${index} 行 within_5min 不能大于 contacted`);
  if (qualified > contacted) throw new Error(`第 ${index} 行 qualified 不能大于 contacted`);
  return { batch_code, leads, contacted, within_5min, qualified, material_check };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.batch_code)) dup.add(row.batch_code);
    seen.add(row.batch_code);
  }
  if (dup.size) throw new Error(`batch_code 重复，一个投放批次一行：${[...dup].join(', ')}`);
}

export function parseLeadCsv(text) {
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

export function parseLeadJson(text) {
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

export function analyzeLeads(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const risks = riskTypesOf(entry);
    const completed = { ...entry, ...ratesOf(entry), risks };
    const priority = priorityOf(completed);
    return { ...completed, priority, actions: actionsFor(completed) };
  });
  const count = (fn) => items.filter(fn).length;
  const sum = (key) => items.reduce((acc, item) => acc + item[key], 0);
  const leadsTotal = sum('leads');
  const contactedTotal = sum('contacted');
  const within5minTotal = sum('within_5min');
  const qualifiedTotal = sum('qualified');
  const rate = (part, total) => (total > 0 ? round1((part / total) * 100) : null);
  return {
    items,
    summary: {
      total: items.length,
      leads_total: leadsTotal,
      contacted_total: contactedTotal,
      within_5min_total: within5minTotal,
      qualified_total: qualifiedTotal,
      contact_rate: rate(contactedTotal, leadsTotal),
      fast_rate: rate(within5minTotal, contactedTotal),
      qualify_rate: rate(qualifiedTotal, contactedTotal),
      contact_gap_count: count((i) => i.risks.includes('触达不足')),
      fast_gap_count: count((i) => i.risks.includes('首响偏慢')),
      qualify_gap_count: count((i) => i.risks.includes('转化偏低')),
      material_fail_count: count((i) => i.material_check === 'fail'),
      material_pending_count: count((i) => i.material_check === 'pending'),
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      '漏斗四级：线索 → 触达 → 5 分钟首响 → 有效线索；触达率 <60%、首响率 <80%、有效率 <10% 标记风险。',
      'P0：素材不合规（当天下架整改）；P1：命中任一漏斗风险；P2：达标或素材待查。',
      '只做漏斗计算与合规标记，不刷量加粉、不做虚假素材、不绕过广告审核。',
    ],
  };
}

const MATERIAL_LABEL = { pass: '过审', pending: '待查', fail: '不合规' };

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微广告线索承接与素材合规报告');
  lines.push('');
  lines.push('> 只做漏斗计算与合规标记，不刷量加粉、不做虚假素材；素材不合规当天下架整改。');
  lines.push('');
  lines.push('| 批次 | 线索 | 触达 | 首响(5min) | 有效 | 触达率 | 首响率 | 有效率 | 素材 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    const rateText = (v) => (v === null ? '—' : `${v}%`);
    lines.push(`| ${entry.batch_code} | ${entry.leads} | ${entry.contacted} | ${entry.within_5min} | ${entry.qualified} | ${rateText(entry.contact_rate)} | ${rateText(entry.fast_rate)} | ${rateText(entry.qualify_rate)} | ${MATERIAL_LABEL[entry.material_check]} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  const s = result.summary;
  lines.push('');
  lines.push(`汇总：${s.total} 个批次；线索 ${s.leads_total} → 触达 ${s.contacted_total} → 首响 ${s.within_5min_total} → 有效 ${s.qualified_total}；整体触达率 ${s.contact_rate}% / 首响率 ${s.fast_rate}% / 有效率 ${s.qualify_rate}%。`);
  lines.push(`风险汇总：触达不足 ${s.contact_gap_count} / 首响偏慢 ${s.fast_gap_count} / 转化偏低 ${s.qualify_gap_count}；素材不合规 ${s.material_fail_count} / 待查 ${s.material_pending_count}；P0 ${s.p0_count} / P1 ${s.p1_count} / P2 ${s.p2_count}。`);
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.batch_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不刷量加粉、不做虚假素材、不绕过广告审核、不抓取平台数据；涉及广告合规争议时应咨询专业人士并遵守广告法与平台规则。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseLeadJson(trimmed);
  return parseLeadCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/lead-audit.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: batch_code, leads, contacted, within_5min, qualified, material_check',
      'material_check: pass 过审 / pending 待查 / fail 不合规',
      '漏斗: 线索 → 触达 → 5分钟首响 → 有效；触达率<60%、首响率<80%、有效率<10% 标记风险',
      '优先级: 素材不合规=P0；命中漏斗风险=P1；达标=P2',
      '只做漏斗计算与合规标记，不刷量加粉、不做虚假素材，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供投放批次 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeLeads(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[lead-audit] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
