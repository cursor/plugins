#!/usr/bin/env node
// 企微会话合规风险自查：对企业自有会话记录做词表级抽检，只输出脱敏片段，不做员工行为监控。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const REQUIRED_COLUMNS = ['session_id', 'staff', 'message'];

export const LEXICON = Object.freeze([
  {
    category: 'exaggeration',
    label: '夸大承诺',
    severity: 2,
    words: ['保证', '绝对', '稳赚', '包治', '包赔', '零风险', '翻倍'],
    action: '撤回或更正话术，按广告法与公司统一口径重写，不做绝对化承诺',
  },
  {
    category: 'private_deal',
    label: '私下交易',
    severity: 3,
    words: ['回扣', '返点', '飞单', '私下转账', '私下收款', '绕过公司'],
    action: '立即上报主管核实，按公司制度处理；不私下收款、不绕开企业流程',
  },
  {
    category: 'off_platform',
    label: '外部导流',
    severity: 2,
    words: ['私号', '私人微信', '加我个人号', '换个号聊', '加我另一个'],
    action: '引导客户回到企业微信官方会话；客户资产沉淀在企业侧，不导流到个人号',
  },
  {
    category: 'sensitive_info',
    label: '信息合规',
    severity: 3,
    words: ['身份证号', '银行卡号', '验证码', '支付密码', '登录密码'],
    action: '停用索取敏感信息的话术；敏感信息不通过会话收集，走官方表单与加密渠道',
  },
]);

const BENCHMARKS = Object.freeze({ redPoints: 5, yellowPoints: 2 });

export const BOUNDARY_TEXT = '本自查基于企业自有会话记录（以企业开通存档能力并完成员工与客户告知为前提）做词表级抽检；只输出脱敏片段，不展示会话原文，不做超出告知范围的个人行为监控，不读取未存档会话。';

function maskSnippet(message, word) {
  const text = String(message);
  const idx = text.indexOf(word);
  if (idx < 0) return `…【${word}】…`;
  const start = Math.max(0, idx - 6);
  const prefix = (start > 0 ? '…' : '') + text.slice(start, idx);
  const end = idx + word.length;
  const suffix = text.slice(end, end + 6) + (end + 6 < text.length ? '…' : '');
  return `${prefix}【${word}】${suffix}`;
}

function checkRows(rows) {
  const hits = [];
  const pointsByStaff = new Map();
  const byCategory = new Map();
  let points = 0;

  rows.forEach((row, index) => {
    const where = `第 ${index + 1} 行`;
    const session_id = String(row.session_id || '').trim();
    if (!session_id) throw new Error(`${where} session_id 为空`);
    const staff = String(row.staff || '').slice(0, 30).trim();
    if (!staff) throw new Error(`${where} staff 为空`);
    const message = String(row.message || '').trim();
    if (!message) throw new Error(`${where} message 为空`);
    const lower = message.toLowerCase();
    for (const entry of LEXICON) {
      for (const word of entry.words) {
        if (lower.includes(word.toLowerCase())) {
          hits.push({
            session_id,
            staff,
            category: entry.category,
            label: entry.label,
            severity: entry.severity,
            word,
            snippet: maskSnippet(message, word),
            row: index + 1,
          });
          points += entry.severity;
          pointsByStaff.set(staff, (pointsByStaff.get(staff) || 0) + entry.severity);
          byCategory.set(entry.category, (byCategory.get(entry.category) || 0) + 1);
        }
      }
    }
  });

  const hasSevere = hits.some((hit) => hit.severity >= 3);
  const grade = points >= BENCHMARKS.redPoints || hasSevere ? 'red' : points >= BENCHMARKS.yellowPoints ? 'yellow' : 'green';

  const staff_rank = [...pointsByStaff.entries()]
    .map(([staff, staff_points]) => ({ staff, points: staff_points }))
    .sort((a, b) => b.points - a.points);

  const categories = LEXICON.map((entry) => ({
    category: entry.category,
    label: entry.label,
    severity: entry.severity,
    hits: byCategory.get(entry.category) || 0,
    action: entry.action,
  }));

  const actions = categories.filter((entry) => entry.hits > 0).map((entry) => entry.action);

  return { hits, grade, points, staff_rank, categories, actions: [...new Set(actions)] };
}

export function auditRisk(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error('没有可分析的数据行');
  const checked = checkRows(rows);
  return {
    total: rows.length,
    grade: checked.grade,
    points: checked.points,
    hits: checked.hits,
    flagged: checked.hits.length,
    staff_rank: checked.staff_rank,
    categories: checked.categories,
    actions: checked.actions,
    benchmark: BENCHMARKS,
    notes: [
      BOUNDARY_TEXT,
      '词表与阈值是内部合规口径，不是法律意见；正式处理决定由管理层与法务做出。',
      '抽样数据只保留会话编号、员工标识（工号/岗位）与脱敏片段，不要上传会话原文。',
    ],
  };
}

export function parseRiskCsv(text) {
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
    rows.push(row);
  }
  return rows;
}

export function parseRiskJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('输入不是合法 JSON');
  }
  if (!Array.isArray(data) || !data.length) throw new Error('JSON 输入必须是非空数组');
  return data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${index + 1} 条不是对象`);
    return item;
  });
}

export function renderMarkdown(result) {
  const lines = [];
  lines.push('## 企微会话合规风险自查报告');
  lines.push('');
  lines.push(`> ${result.notes[0]}`);
  lines.push('');
  lines.push(`总体：抽检 ${result.total} 条，命中 ${result.flagged} 处，风险分 ${result.points}（≥${BENCHMARKS.redPoints} 或命中高危 → red，≥${BENCHMARKS.yellowPoints} → yellow），评级 ${result.grade}。`);
  lines.push('');
  lines.push('| 风险类别 | 严重度 | 命中数 | 处理建议 |');
  lines.push('| --- | --- | --- | --- |');
  for (const entry of result.categories) {
    lines.push(`| ${entry.label} | ${entry.severity} | ${entry.hits} | ${entry.action} |`);
  }
  if (result.staff_rank.length) {
    lines.push('');
    lines.push('| 员工（工号/岗位） | 风险分 |');
    lines.push('| --- | --- |');
    for (const entry of result.staff_rank) {
      lines.push(`| ${entry.staff} | ${entry.points} |`);
    }
  }
  if (result.hits.length) {
    lines.push('');
    lines.push('### 命中明细（脱敏）');
    for (const hit of result.hits) {
      lines.push(`- ${hit.session_id}（行 ${hit.row}，${hit.staff}）[${hit.label}·${hit.severity}] ${hit.snippet}`);
    }
  }
  if (result.actions.length) {
    lines.push('');
    lines.push('### 整改动作');
    for (const action of result.actions) lines.push(`- ${action}`);
  }
  lines.push('');
  lines.push('边界：只输出脱敏片段、不展示会话原文；不做超出告知范围的个人行为监控；处理决定由管理层与法务做出，本报告不是处罚依据。');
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
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) return parseRiskJson(trimmed);
  return parseRiskCsv(text);
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/risk-audit.mjs --input <csv|json> [--out report.md] [--json]',
      '',
      'CSV 必填列: session_id, staff, message',
      '词表四类：夸大承诺(2) / 私下交易(3) / 外部导流(2) / 信息合规(3)；风险分 = 命中严重度求和。',
      '≥5 分或命中严重度 3 → red；≥2 分 → yellow。输出只含脱敏片段，不展示原文。',
      '自查以企业开通存档能力并完成员工与客户告知为前提；不做超出告知范围的个人行为监控。',
      '只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.input) fail('缺少 --input；请提供会话抽检 CSV 或 JSON 文件');
  try {
    const rows = readInput(String(flags.input));
    const result = auditRisk(rows);
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), renderMarkdown(result), 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...result });
    } else {
      process.stdout.write(renderMarkdown(result));
      if (flags['out']) process.stderr.write(`[risk-audit] 报告已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
