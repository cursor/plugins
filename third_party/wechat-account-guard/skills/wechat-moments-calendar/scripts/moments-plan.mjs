#!/usr/bin/env node
// 30 天内容日历确定性生成：支柱配比 → 平滑排期 → 周末去促销 → CSV。
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, fail, printJson } from './lib/cli.mjs';

export const DEFAULT_PILLARS = [
  { name: '专业', weight: 40 },
  { name: '案例', weight: 25 },
  { name: '生活', weight: 20 },
  { name: '促销', weight: 15 },
];
export const SLOT_TIMES = ['08:30', '12:30', '20:00'];
export const MAX_ACCOUNTS = 20;
const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];
const CODE_RE = /^(?=.*[a-z])[a-z0-9][a-z0-9_-]{0,31}$/;
const PILLAR_NAME_RE = /^[\u4e00-\u9fa5A-Za-z0-9_-]{1,12}$/;

const TOPIC_HINTS = {
  专业: '行业知识/避坑指南：给一条可执行建议',
  案例: '真实客户故事（脱敏）：问题—做法—结果',
  生活: '店内日常/真实生活：有细节的照片',
  促销: '活动福利：写清时间、门槛、行动',
};
const DEFAULT_TOPIC = '自定义栏目：保持一个观点、一张真实图片';

export function parseMonth(value) {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(String(value || '').trim());
  if (!match) throw new Error('--month 格式必须是 YYYY-MM，例如 2026-12');
  return { year: Number(match[1]), month: Number(match[2]) };
}

export function parseAccounts(value) {
  const list = [];
  for (const raw of String(value || '').split(',')) {
    const id = raw.trim().toLowerCase();
    if (!id) continue;
    if (!CODE_RE.test(id)) throw new Error(`账号代号不合法：${id}（只能用小写字母、数字、下划线、短横线，必须含字母）`);
    if (!list.includes(id)) list.push(id);
  }
  if (!list.length) throw new Error('至少需要一个账号代号，例如 --accounts wx01');
  if (list.length > MAX_ACCOUNTS) throw new Error(`账号数超过上限 ${MAX_ACCOUNTS}`);
  return list;
}

export function parsePillars(value) {
  if (value === undefined || value === true) return DEFAULT_PILLARS;
  const pillars = [];
  for (const raw of String(value).split(',')) {
    const part = raw.trim();
    if (!part) continue;
    const idx = part.lastIndexOf(':');
    if (idx <= 0) throw new Error(`--pillars 格式错误：${part}（应为 名称:权重）`);
    const name = part.slice(0, idx).trim();
    const weightText = part.slice(idx + 1).trim();
    if (!PILLAR_NAME_RE.test(name)) throw new Error(`支柱名称不合法：${name}（1–12 位中文/字母/数字）`);
    const weight = Number(weightText);
    if (!Number.isInteger(weight) || weight < 0 || weight > 100) {
      throw new Error(`支柱权重必须是 0–100 的整数：${part}`);
    }
    if (pillars.some((pillar) => pillar.name === name)) throw new Error(`支柱名称重复：${name}`);
    pillars.push({ name, weight });
  }
  if (!pillars.length) throw new Error('--pillars 不能为空');
  const sum = pillars.reduce((total, pillar) => total + pillar.weight, 0);
  if (sum !== 100) throw new Error(`--pillars 权重合计必须等于 100，当前为 ${sum}`);
  return pillars;
}

function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function weekdayOf(year, month, day) {
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

// 平滑加权轮询：让支柱按权重均匀交错，避免连续同栏目。
function buildPillarSequence(pillars, total) {
  const scores = pillars.map(() => 0);
  const sequence = [];
  for (let i = 0; i < total; i += 1) {
    pillars.forEach((pillar, index) => {
      scores[index] += pillar.weight;
    });
    let best = 0;
    for (let j = 1; j < scores.length; j += 1) {
      if (scores[j] > scores[best]) best = j;
    }
    sequence.push(pillars[best].name);
    scores[best] -= 100;
  }
  return sequence;
}

export function buildCalendar({ month, accounts, perDay = 2, pillars = DEFAULT_PILLARS }) {
  const perDayNo = Number(perDay);
  if (!Number.isInteger(perDayNo) || perDayNo < 1 || perDayNo > 3) {
    throw new Error('--per-day 必须是 1–3 的整数');
  }
  const { year, month: monthNo } = month;
  const days = daysInMonth(year, monthNo);
  const total = days * accounts.length * perDayNo;
  const sequence = buildPillarSequence(pillars, total);

  const entries = [];
  let cursor = 0;
  for (let day = 1; day <= days; day += 1) {
    const weekday = weekdayOf(year, monthNo, day);
    for (const account of accounts) {
      for (let slot = 0; slot < perDayNo; slot += 1) {
        entries.push({
          date: `${year}-${String(monthNo).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
          weekday,
          account_id: account,
          pillar: sequence[cursor],
          publish_time: SLOT_TIMES[slot],
          note: '',
        });
        cursor += 1;
      }
    }
  }

  const warnings = [];
  const promoWeight = pillars.find((pillar) => pillar.name === '促销')?.weight ?? 0;
  if (promoWeight > 20) warnings.push('促销支柱权重建议 ≤20%，当前已超过。');

  const isWeekend = (entry) => entry.weekday === 0 || entry.weekday === 6;
  let unresolved = 0;
  for (let i = 0; i < entries.length; i += 1) {
    const entry = entries[i];
    if (!isWeekend(entry) || entry.pillar !== '促销') continue;
    let swapIndex = -1;
    for (let j = i + 1; j < entries.length; j += 1) {
      if (!isWeekend(entries[j]) && entries[j].pillar !== '促销') {
        swapIndex = j;
        break;
      }
    }
    if (swapIndex === -1) {
      for (let j = i - 1; j >= 0; j -= 1) {
        if (!isWeekend(entries[j]) && entries[j].pillar !== '促销') {
          swapIndex = j;
          break;
        }
      }
    }
    if (swapIndex === -1) {
      unresolved += 1;
      entry.note = '周末不建议促销，建议改期';
      continue;
    }
    const swapped = entries[swapIndex].pillar;
    entries[swapIndex].pillar = entry.pillar;
    entry.pillar = swapped;
  }
  if (unresolved) {
    warnings.push(`有 ${unresolved} 条周末促销无法与工作日对调（促销权重过高），已在备注标记「建议改期」。`);
  }

  const counts = {};
  for (const entry of entries) {
    entry.topic_hint = TOPIC_HINTS[entry.pillar] || DEFAULT_TOPIC;
    counts[entry.pillar] = (counts[entry.pillar] || 0) + 1;
  }

  return {
    month: `${year}-${String(monthNo).padStart(2, '0')}`,
    days,
    accounts,
    per_day: perDayNo,
    pillars,
    pillar_counts: counts,
    entries,
    warnings,
    rules: [
      '每号每天 1–3 条，固定时段；周末不排促销。',
      '内容来自真实工作与生活，案例脱敏且获授权；不刷屏、不买互动。',
      '本日历是排期工具，不保证任何互动或转化结果。',
    ],
  };
}

function csvEscape(value) {
  const text = String(value === undefined ? '' : value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function renderCsv(calendar) {
  const lines = ['日期,星期,账号,支柱,选题提示,发布时段,备注'];
  for (const entry of calendar.entries) {
    lines.push([
      entry.date,
      `周${WEEKDAYS[entry.weekday]}`,
      entry.account_id,
      entry.pillar,
      entry.topic_hint,
      entry.publish_time,
      entry.note,
    ].map(csvEscape).join(','));
  }
  return `${lines.join('\r\n')}\r\n`;
}

export function renderMarkdown(calendar) {
  const lines = [];
  lines.push(`## 内容日历（${calendar.month}）`);
  lines.push('');
  const pillarText = calendar.pillars.map((pillar) => `${pillar.name} ${pillar.weight}%`).join(' · ');
  lines.push(`账号：${calendar.accounts.join(', ')}；每号每天 ${calendar.per_day} 条；支柱配比：${pillarText}。`);
  lines.push('');
  lines.push('| 日期 | 星期 | 账号 | 支柱 | 选题提示 | 时段 | 备注 |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const entry of calendar.entries) {
    lines.push(`| ${entry.date} | 周${WEEKDAYS[entry.weekday]} | ${entry.account_id} | ${entry.pillar} | ${entry.topic_hint} | ${entry.publish_time} | ${entry.note} |`);
  }
  if (calendar.warnings.length) {
    lines.push('');
    for (const warning of calendar.warnings) lines.push(`> ⚠ ${warning}`);
  }
  lines.push('');
  lines.push('> 周末不排促销；案例需真实且脱敏；不刷屏、不买互动。');
  return `${lines.join('\n')}\n`;
}

function readPillars(flags) {
  return parsePillars(flags.pillars);
}

function currentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function main() {
  const { flags } = parseArgs(process.argv.slice(2), { booleans: ['json', 'help'] });
  if (flags.help) {
    process.stdout.write([
      '用法: node scripts/moments-plan.mjs --month YYYY-MM --accounts wx01[,wx02] [--per-day 2] [--pillars "专业:40,案例:25,生活:20,促销:15"] [--out calendar.csv] [--json]',
      '',
      '--per-day  每号每天条数，1–3，默认 2',
      '--pillars  内容支柱配比（名称:权重），权重合计必须 = 100；默认 专业:40,案例:25,生活:20,促销:15',
      '周末不排促销：会自动与工作日非促销条目对调；对调不了时在备注标记。',
      '--out 输出带 UTF-8 BOM 的 CSV；只做确定性计算，不发送任何统计事件。',
      '',
    ].join('\n'));
    return;
  }
  if (!flags.accounts) fail('缺少 --accounts；例如 --accounts wx01');
  try {
    const month = parseMonth(flags.month === undefined ? currentMonth() : flags.month);
    const accounts = parseAccounts(flags.accounts);
    const pillars = readPillars(flags);
    const calendar = buildCalendar({
      month,
      accounts,
      perDay: flags['per-day'] === undefined ? 2 : flags['per-day'],
      pillars,
    });
    if (flags['out']) {
      fs.writeFileSync(String(flags['out']), `\uFEFF${renderCsv(calendar)}`, 'utf8');
    }
    if (flags.json) {
      printJson({ ok: true, ...calendar });
    } else {
      process.stdout.write(renderMarkdown(calendar));
      if (flags['out']) process.stderr.write(`[moments-plan] 日历已写入 ${path.resolve(String(flags['out']))}\n`);
    }
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
