import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_PILLARS,
  buildCalendar,
  parseAccounts,
  parseMonth,
  parsePillars,
  renderCsv,
} from '../scripts/moments-plan.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'moments-plan.mjs');

test('业务用例 1（默认配比）：2026-12 单号每天 2 条 → 62 条、支柱接近 40/25/20/15', () => {
  const calendar = buildCalendar({
    month: { year: 2026, month: 12 },
    accounts: ['wx01'],
    perDay: 2,
    pillars: DEFAULT_PILLARS,
  });
  assert.equal(calendar.days, 31);
  assert.equal(calendar.entries.length, 62);
  assert.equal(calendar.entries[0].publish_time, '08:30');
  assert.equal(calendar.entries[1].publish_time, '12:30');
  const sums = Object.values(calendar.pillar_counts).reduce((sum, value) => sum + value, 0);
  assert.equal(sums, 62);
  const expected = { 专业: 24.8, 案例: 15.5, 生活: 12.4, 促销: 9.3 };
  for (const [name, value] of Object.entries(expected)) {
    assert.ok(Math.abs(calendar.pillar_counts[name] - value) <= 1, `${name} 数量偏离过大`);
  }
});

test('业务用例 2（配比校验）：合计不为 100、格式错误、非整数权重、重名 → 拒绝', () => {
  assert.throws(() => parsePillars('专业:50,案例:40'), /权重合计必须等于 100/);
  assert.throws(() => parsePillars('专业40'), /--pillars 格式错误/);
  assert.throws(() => parsePillars('专业:40.5,案例:59.5'), /权重必须是 0–100 的整数/);
  assert.throws(() => parsePillars('专业:50,专业:50'), /支柱名称重复/);
});

test('业务用例 3（周末去促销）：50/50 促销+生活 → 周末无促销，配比保留', () => {
  const calendar = buildCalendar({
    month: { year: 2026, month: 12 },
    accounts: ['wx01'],
    perDay: 1,
    pillars: parsePillars('促销:50,生活:50'),
  });
  assert.equal(calendar.entries.length, 31);
  for (const entry of calendar.entries) {
    if (entry.weekday === 0 || entry.weekday === 6) {
      assert.notEqual(entry.pillar, '促销', `${entry.date} 周末仍排了促销`);
    }
  }
  assert.equal(calendar.pillar_counts.促销, 16);
  assert.equal(calendar.pillar_counts.生活, 15);
});

test('业务用例 4（参数越界）：per-day、month、账号代号非法 → 可读错误', () => {
  const month = { year: 2026, month: 12 };
  assert.throws(
    () => buildCalendar({ month, accounts: ['wx01'], perDay: 0 }),
    /--per-day 必须是 1–3 的整数/,
  );
  assert.throws(
    () => buildCalendar({ month, accounts: ['wx01'], perDay: 4 }),
    /--per-day 必须是 1–3 的整数/,
  );
  assert.throws(() => parseMonth('2026-13'), /--month 格式必须是 YYYY-MM/);
  assert.throws(() => parseMonth('2026/12'), /--month 格式必须是 YYYY-MM/);
  assert.throws(() => parseAccounts('13800000000'), /账号代号不合法/);
});

test('业务用例 5（多号排期）：双号每天 1 条 → 每日两个账号各 1 条', () => {
  const calendar = buildCalendar({
    month: { year: 2026, month: 12 },
    accounts: ['wx01', 'wx02'],
    perDay: 1,
  });
  assert.equal(calendar.entries.length, 62);
  const firstDay = calendar.entries.filter((entry) => entry.date === '2026-12-01');
  assert.deepEqual(firstDay.map((entry) => entry.account_id), ['wx01', 'wx02']);
});

test('CSV 渲染：表头、列数与内容正确', () => {
  const calendar = buildCalendar({ month: { year: 2026, month: 12 }, accounts: ['wx01'], perDay: 1 });
  const csv = renderCsv(calendar);
  const lines = csv.trim().split('\r\n');
  assert.equal(lines[0], '日期,星期,账号,支柱,选题提示,发布时段,备注');
  assert.equal(lines.length, calendar.entries.length + 1);
  assert.ok(lines[1].startsWith('2026-12-01,周二,wx01,'));
});

test('CLI：--out 写带 BOM 的 CSV；非法月份退出 1 且无堆栈', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'moments-cli-'));
  const out = path.join(dir, 'calendar.csv');
  await execFileAsync(
    process.execPath,
    [SCRIPT, '--month', '2026-12', '--accounts', 'wx01', '--per-day', '1', '--out', out, '--json'],
    { cwd: SKILL_ROOT, encoding: 'utf8' },
  );
  const text = fs.readFileSync(out, 'utf8');
  assert.ok(text.startsWith('\uFEFF'), 'CSV 应带 UTF-8 BOM');
  assert.ok(text.includes('日期,星期,账号,支柱,选题提示,发布时段,备注'));

  let error = null;
  try {
    await execFileAsync(process.execPath, [SCRIPT, '--month', '2026-13', '--accounts', 'wx01'], {
      cwd: SKILL_ROOT,
      encoding: 'utf8',
    });
  } catch (err) {
    error = err;
  }
  assert.ok(error);
  assert.equal(error.code, 1);
  assert.match(error.stderr, /--month 格式必须是 YYYY-MM/);
  assert.ok(!error.stderr.includes('TypeError'));
});
