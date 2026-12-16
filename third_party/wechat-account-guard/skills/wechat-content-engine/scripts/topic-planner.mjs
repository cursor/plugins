#!/usr/bin/env node
// 选题台账诊断：只做支柱配比与归因计算，不刷量、不搬运抄袭、不自动群发内容。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['topic_code', 'pillar', 'used', 'views', 'interactions', 'deals'];
export const PILLARS = ['persona', 'product', 'case', 'engage'];
export const USED_VALUES = ['yes', 'no'];

const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const COUNT_RE = /^\d{1,7}$/;

const round1 = (n) => Math.round(n * 10) / 10;

export function riskTypesOf(entry) {
  const risks = [];
  const zeroInteraction = entry.used === 'yes' && entry.views >= 500 && entry.interactions === 0;
  if (zeroInteraction) risks.push('零互动');
  if (entry.used === 'yes' && entry.views >= 100 && !zeroInteraction && entry.interactions / entry.views < 0.01) risks.push('低互动率');
  if (entry.used === 'no') risks.push('积压未用');
  return risks;
}

export function priorityOf(entry) {
  if (entry.used === 'yes' && entry.views >= 500 && entry.interactions === 0) return 'P0';
  if (riskTypesOf(entry).length) return 'P1';
  return 'P2';
}

export function actionsFor(entry) {
  const actions = [];
  if (entry.risks.includes('零互动')) actions.push('当天复盘：开头钩子、利益点、互动引导至少改一处，下一轮小范围验证');
  if (entry.risks.includes('低互动率')) actions.push('降权发布频次，换表达形式（图文→问答、长文→短句）再测');
  if (entry.risks.includes('积压未用')) actions.push('超一个月未用的重新评估：过时的删、有效的排进日历、其余降级为素材');
  if (entry.priority === 'P2') actions.push('保持配比节奏，继续记录曝光与互动');
  return actions;
}

function parseCount(value, index, col) {
  const text = String(value === undefined || value === null ? '' : value).trim();
  if (!COUNT_RE.test(text)) throw new Error(`第 ${index} 行 ${col} 需为非负整数`);
  return Number(text);
}

function normalizeCode(value, index) {
  const code = String(value || '').trim();
  if (!code) throw new Error(`第 ${index} 行 topic_code 为空`);
  if (/^\d{6,}$/.test(code)) throw new Error(`第 ${index} 行 topic_code 禁止使用手机号/QQ号，请改用字母+数字代号`);
  if (!CODE_RE.test(code)) throw new Error(`第 ${index} 行 topic_code 需含小写字母，最长 32 位，只允许 a-z 0-9 _ -`);
  return code;
}

function parseRow(row, index) {
  const topic_code = normalizeCode(row.topic_code, index);
  const pillar = String(row.pillar || '').trim().toLowerCase();
  if (!PILLARS.includes(pillar)) throw new Error(`第 ${index} 行 pillar 必须是 ${PILLARS.join('/')} 之一`);
  const used = String(row.used || '').trim().toLowerCase();
  if (!USED_VALUES.includes(used)) throw new Error(`第 ${index} 行 used 必须是 ${USED_VALUES.join('/')} 之一`);
  const views = parseCount(row.views, index, 'views');
  const interactions = parseCount(row.interactions, index, 'interactions');
  const deals = parseCount(row.deals, index, 'deals');
  if (interactions > views) throw new Error(`第 ${index} 行 interactions 不能大于 views`);
  return { topic_code, pillar, used, views, interactions, deals };
}

function assertUnique(rows) {
  const seen = new Set();
  const dup = new Set();
  for (const row of rows) {
    if (seen.has(row.topic_code)) dup.add(row.topic_code);
    seen.add(row.topic_code);
  }
  if (dup.size) throw new Error(`topic_code 重复，一个选题一行：${[...dup].join(', ')}`);
}

export function parseTopicCsv(text) {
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

export function parseTopicJson(text) {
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

export function analyzeTopics(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const items = rows.map((entry) => {
    const risks = riskTypesOf(entry);
    const priority = priorityOf(entry);
    const rate = entry.views > 0 ? round1((entry.interactions / entry.views) * 100) : null;
    return { ...entry, risks, priority, interaction_rate: rate, actions: actionsFor({ ...entry, risks, priority }) };
  });
  const count = (fn) => items.filter(fn).length;
  const sum = (key) => items.reduce((acc, item) => acc + item[key], 0);
  const viewsTotal = sum('views');
  const interactionsTotal = sum('interactions');
  const byPillar = {};
  for (const pillar of PILLARS) {
    const group = items.filter((item) => item.pillar === pillar);
    const gViews = group.reduce((acc, item) => acc + item.views, 0);
    byPillar[pillar] = {
      count: group.length,
      views: gViews,
      interactions: group.reduce((acc, item) => acc + item.interactions, 0),
      deals: group.reduce((acc, item) => acc + item.deals, 0),
      interaction_rate: gViews > 0 ? round1((group.reduce((acc, item) => acc + item.interactions, 0) / gViews) * 100) : null,
    };
  }
  return {
    items,
    summary: {
      total: items.length,
      used_count: count((i) => i.used === 'yes'),
      backlog_count: count((i) => i.used === 'no'),
      views_total: viewsTotal,
      interactions_total: interactionsTotal,
      deals_total: sum('deals'),
      overall_interaction_rate: viewsTotal > 0 ? round1((interactionsTotal / viewsTotal) * 100) : null,
      zero_interaction_count: count((i) => i.risks.includes('零互动')),
      low_rate_count: count((i) => i.risks.includes('低互动率')),
      backlog_topic_count: count((i) => i.risks.includes('积压未用')),
      by_pillar: byPillar,
      p0_count: count((i) => i.priority === 'P0'),
      p1_count: count((i) => i.priority === 'P1'),
      p2_count: count((i) => i.priority === 'P2'),
    },
    notes: [
      '四支柱：persona 人设 / product 产品 / case 案例 / engage 互动；参考配比 40/30/20/10。',
      '风险：零互动（已发布且曝光≥500、互动=0，P0）、低互动率（曝光≥100 且 <1%）、积压未用。',
      '归因链：选题 → 曝光 → 互动 → 咨询 → 成交；只做台账计算，不刷量、不搬运抄袭。',
    ],
  };
}

const PILLAR_LABEL = { persona: '人设', product: '产品', case: '案例', engage: '互动' };
const RATE = (v) => (v === null ? '—' : `${v}%`);

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 个微选题库与内容归因报告');
  lines.push('');
  lines.push('> 归因链：选题 → 曝光 → 互动 → 咨询 → 成交；只做台账计算，不刷量、不搬运抄袭。');
  lines.push('');
  lines.push('| 选题 | 支柱 | 已用 | 曝光 | 互动 | 成交 | 互动率 | 风险 | 优先级 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of result.items) {
    lines.push(`| ${entry.topic_code} | ${PILLAR_LABEL[entry.pillar]} | ${entry.used === 'yes' ? '是' : '否'} | ${entry.views} | ${entry.interactions} | ${entry.deals} | ${RATE(entry.interaction_rate)} | ${entry.risks.join(' / ') || '—'} | ${entry.priority} |`);
  }
  const s = result.summary;
  lines.push('');
  lines.push(`汇总：${s.total} 个选题（已用 ${s.used_count} / 积压 ${s.backlog_count}）；总曝光 ${s.views_total}、总互动 ${s.interactions_total}、总成交 ${s.deals_total}，整体互动率 ${RATE(s.overall_interaction_rate)}；零互动 ${s.zero_interaction_count} / 低互动率 ${s.low_rate_count} / 积压 ${s.backlog_topic_count}；P0 ${s.p0_count} / P1 ${s.p1_count} / P2 ${s.p2_count}。`);
  lines.push('');
  lines.push('支柱配比：');
  for (const pillar of PILLARS) {
    const g = s.by_pillar[pillar];
    lines.push(`- ${PILLAR_LABEL[pillar]}：${g.count} 个选题，曝光 ${g.views}，互动率 ${RATE(g.interaction_rate)}，成交 ${g.deals}`);
  }
  for (const entry of result.items.filter((item) => item.priority !== 'P2')) {
    lines.push('');
    lines.push(`### ${entry.topic_code}（${entry.priority} / ${entry.risks.join('、') || '待跟进'}）`);
    for (const action of entry.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：不刷量互动、不搬运抄袭、不批量洗稿、不虚假数据、不自动群发内容；涉及版权或广告合规时应咨询专业人士并遵守著作权法与广告法规。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseTopicJson(trimmed);
  return parseTopicCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/topic-planner.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: topic_code, pillar, used, views, interactions, deals',
      'pillar: persona 人设 / product 产品 / case 案例 / engage 互动；used: yes/no',
      '风险: 零互动(曝光≥500互动=0, P0)、低互动率(曝光≥100且<1%)、积压未用',
      '只做台账诊断与配比建议，不刷量、不搬运抄袭，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供选题台账 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = analyzeTopics(rows);
    if (flags.out) fs.writeFileSync(String(flags.out), renderMarkdown(result), 'utf8');
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags.out) process.stderr.write(`[topic-planner] 报告已写入 ${path.resolve(String(flags.out))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
