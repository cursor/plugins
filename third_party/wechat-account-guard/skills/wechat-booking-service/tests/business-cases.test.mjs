import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeBookings,
  parseBookingCsv,
  priorityOf,
} from '../scripts/booking-sheet.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'booking-sheet.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'booking-sample.csv');

function row(code, service, slot, deposit, status, callbackDays) {
  return { booking_code: code, service, slot_in_days: slot, deposit_yuan: deposit, status, last_callback_days: callbackDays };
}

test('业务用例 1（今日到店）：待到店且剩余 0 天 → P0 当天确认', () => {
  const result = analyzeBookings([row('bk-b01', 'haircut', 0, 100, 'booked', 0)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['今日到店']);
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('当天')));
});

test('业务用例 2（到店边界）：剩余 1 天 → P0；剩余 2 天 → 非 P0', () => {
  const at1 = analyzeBookings([row('bk-b02', 'facial', 1, 500, 'booked', 0)]);
  assert.deepEqual(at1.items[0].risks, ['今日到店']);
  const at2 = analyzeBookings([row('bk-b03', 'facial', 2, 500, 'booked', 0)]);
  assert.deepEqual(at2.items[0].risks, []);
  assert.equal(at2.items[0].priority, 'P2');
});

test('业务用例 3（爽约回访边界）：回访 3 天不算未回访；4 天算', () => {
  const at3 = analyzeBookings([row('bk-b04', 'manicure', 3, 200, 'noshow', 3)]);
  assert.deepEqual(at3.items[0].risks, []);
  const at4 = analyzeBookings([row('bk-b05', 'manicure', 3, 200, 'noshow', 4)]);
  assert.deepEqual(at4.items[0].risks, ['爽约未回访']);
  assert.equal(at4.items[0].priority, 'P1');
});

test('业务用例 4（大额定金边界）：1000 算大额；999.99 不算', () => {
  const at = analyzeBookings([row('bk-b06', 'spa', 5, 1000, 'booked', 0)]);
  assert.deepEqual(at.items[0].risks, ['大额定金']);
  const under = analyzeBookings([row('bk-b07', 'spa', 5, 999.99, 'booked', 0)]);
  assert.deepEqual(under.items[0].risks, []);
});

test('业务用例 5（回访超期）：已到店超 7 天未回访 → P1', () => {
  const result = analyzeBookings([row('bk-b08', 'spa', 0, 300, 'visited', 8)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['回访超期']);
  assert.equal(entry.priority, 'P1');
});

test('业务用例 6（叠加风险）：已到店 + 大额定金 + 回访超期 → P1 三风险', () => {
  const result = analyzeBookings([row('bk-b09', 'spa', 0, 1200, 'visited', 8)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['大额定金', '回访超期']);
  assert.equal(entry.priority, 'P1');
});

test('业务用例 7（优先级口径）：今日到店 P0、其余风险 P1、正常 P2', () => {
  assert.equal(priorityOf(row('bk-b10', 'haircut', 1, 100, 'booked', 0)), 'P0');
  assert.equal(priorityOf(row('bk-b11', 'manicure', 3, 200, 'noshow', 4)), 'P1');
  assert.equal(priorityOf(row('bk-b12', 'massage', 5, 300, 'booked', 0)), 'P2');
  assert.equal(priorityOf(row('bk-b13', 'haircare', 0, 300, 'visited', 3)), 'P2');
});

test('业务用例 8（校验）：非法状态、服务为空、定金两位小数以上均拒绝', () => {
  const base = 'booking_code,service,slot_in_days,deposit_yuan,status,last_callback_days\n';
  assert.throws(() => parseBookingCsv(`${base}bk-c01,haircut,3,100,later,0\n`), /status/);
  assert.throws(() => parseBookingCsv(`${base}bk-c02,,3,100,booked,0\n`), /service/);
  assert.throws(() => parseBookingCsv(`${base}bk-c03,haircut,3,100.555,booked,0\n`), /deposit_yuan/);
});

test('业务用例 9（重复预约）：同一 booking_code 重复直接报错', () => {
  const csv = 'booking_code,service,slot_in_days,deposit_yuan,status,last_callback_days\nbk-d01,haircut,3,100,booked,0\nbk-d01,haircut,3,100,booked,0\n';
  assert.throws(() => parseBookingCsv(csv), /booking_code 重复/);
});

test('业务用例 10（缺失列）：缺少 status 明确报错', () => {
  const csv = 'booking_code,service,slot_in_days,deposit_yuan,last_callback_days\nbk-e01,haircut,3,100,0\n';
  assert.throws(() => parseBookingCsv(csv), /缺少必填列：status/);
});

test('业务用例 11（脏数据）：非法天数、手机号代号均拒绝', () => {
  const base = 'booking_code,service,slot_in_days,deposit_yuan,status,last_callback_days\n';
  assert.throws(() => parseBookingCsv(`${base}bk-f01,haircut,abc,100,booked,0\n`), /slot_in_days/);
  assert.throws(() => parseBookingCsv(`${base}bk-f02,haircut,3,100,booked,1000\n`), /last_callback_days/);
  assert.throws(() => parseBookingCsv(`${base}13800138000,haircut,3,100,booked,0\n`), /手机号/);
});

test('业务用例 12（样例汇总）：8 个预约、今日到店 2、爽约未回访 1、大额 1、超期 1、到店率 66.7%、P0 2/P1 2/P2 4', () => {
  const rows = parseBookingCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeBookings(rows);
  const s = result.summary;
  assert.equal(s.total, 8);
  assert.equal(s.booked_count, 4);
  assert.equal(s.visited_count, 2);
  assert.equal(s.noshow_count, 2);
  assert.equal(s.cancelled_count, 0);
  assert.equal(s.today_count, 2);
  assert.equal(s.noshow_uncalled_count, 1);
  assert.equal(s.large_deposit_count, 1);
  assert.equal(s.visit_overdue_count, 1);
  assert.equal(s.deposit_total, 4300);
  assert.equal(s.visit_rate, 50);
  assert.equal(s.p0_count, 2);
  assert.equal(s.p1_count, 2);
  assert.equal(s.p2_count, 4);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'booking-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 2);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微预约到店与履约回访报告'));
  assert.ok(markdown.includes('bk-a01'));
  assert.ok(markdown.includes('边界'));
});
