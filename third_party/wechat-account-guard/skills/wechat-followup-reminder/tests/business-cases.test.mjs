import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeFollowup,
  parseFollowupCsv,
  priorityOf,
  zoneOf,
} from '../scripts/followup-plan.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'followup-plan.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'followup-sample.csv');

function row(code, stage, dueInDays, amountYuan, lastTouchDays) {
  return {
    cust_code: code,
    stage,
    due_in_days: dueInDays,
    amount_yuan: amountYuan,
    last_touch_days: lastTouchDays,
  };
}

test('业务用例 1（今日到期大额）：renew 0 天 3200 元 → P0，今天联系', () => {
  const result = analyzeFollowup([row('fu-a01', 'renew', 0, 3200, 2)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['今日到期']);
  assert.equal(entry.zone, 'urgent');
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('今天联系')));
});

test('业务用例 2（到期边界分区）：3 天紧急、4 天本周、7 天本周、8 天排期', () => {
  assert.equal(zoneOf(3), 'urgent');
  assert.equal(zoneOf(4), 'this_week');
  assert.equal(zoneOf(7), 'this_week');
  assert.equal(zoneOf(8), 'later');
});

test('业务用例 3（P0 金额门槛）：到期 3 天金额 1000 → P0；999.99 → P1', () => {
  const hit = analyzeFollowup([row('fu-b01', 'renew', 3, 1000, 5)]);
  assert.equal(hit.items[0].priority, 'P0');
  const miss = analyzeFollowup([row('fu-b02', 'renew', 3, 999.99, 5)]);
  assert.equal(miss.items[0].priority, 'P1');
  assert.deepEqual(miss.items[0].risks, ['三日内到期']);
});

test('业务用例 4（大额门槛）：金额正好 5000 → P1 大额，即使远期', () => {
  const result = analyzeFollowup([row('fu-b03', 'repeat', 45, 5000, 8)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['大额']);
  assert.equal(entry.zone, 'later');
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('双人核对')));
});

test('业务用例 5（未触达边界）：31 天未触达 → P1 长期未触达；30 天不算', () => {
  const hit = analyzeFollowup([row('fu-b04', 'followup', 30, 600, 31)]);
  assert.deepEqual(hit.items[0].risks, ['长期未触达']);
  assert.equal(hit.items[0].priority, 'P1');
  const clean = analyzeFollowup([row('fu-b05', 'followup', 30, 600, 30)]);
  assert.deepEqual(clean.items[0].risks, []);
  assert.equal(clean.items[0].priority, 'P2');
});

test('业务用例 6（复购提醒）：repeat 是合法 stage，输出复购动作', () => {
  const result = analyzeFollowup([row('fu-a08', 'repeat', 45, 6800, 8)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['大额']);
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.length > 0);
});

test('业务用例 7（优先级口径）：P0 双条件优先，其余命中单条件为 P1', () => {
  assert.equal(priorityOf({ due_in_days: 2, amount_yuan: 8800, last_touch_days: 1, risks: ['三日内到期', '大额'] }), 'P0');
  assert.equal(priorityOf({ due_in_days: 3, amount_yuan: 980, last_touch_days: 15, risks: ['三日内到期'] }), 'P1');
  assert.equal(priorityOf({ due_in_days: 30, amount_yuan: 600, last_touch_days: 60, risks: ['长期未触达'] }), 'P1');
  assert.equal(priorityOf({ due_in_days: 5, amount_yuan: 800, last_touch_days: 10, risks: [] }), 'P2');
});

test('业务用例 8（金额合计）：两位小数金额求和精确', () => {
  const result = analyzeFollowup([row('fu-c01', 'renew', 1, 100.5, 3), row('fu-c02', 'followup', 9, 49.5, 3)]);
  assert.equal(result.summary.amount_total, 150);
});

test('业务用例 9（重复事项）：同一 cust_code 重复直接报错', () => {
  const csv = 'cust_code,stage,due_in_days,amount_yuan,last_touch_days\nfu-d01,renew,3,500,10\nfu-d01,renew,3,500,10\n';
  assert.throws(() => parseFollowupCsv(csv), /cust_code 重复/);
});

test('业务用例 10（缺失列）：缺少 last_touch_days 明确报错', () => {
  const csv = 'cust_code,stage,due_in_days,amount_yuan\nfu-e01,renew,3,500\n';
  assert.throws(() => parseFollowupCsv(csv), /缺少必填列：last_touch_days/);
});

test('业务用例 11（脏数据）：非法事项、负数天数、坏金额、手机号代号均拒绝', () => {
  const base = 'cust_code,stage,due_in_days,amount_yuan,last_touch_days\n';
  assert.throws(() => parseFollowupCsv(`${base}fu-f01,renewal,3,500,10\n`), /stage/);
  assert.throws(() => parseFollowupCsv(`${base}fu-f02,renew,-3,500,10\n`), /due_in_days/);
  assert.throws(() => parseFollowupCsv(`${base}fu-f03,renew,3,12.345,10\n`), /amount_yuan/);
  assert.throws(() => parseFollowupCsv(`${base}13800138000,renew,3,500,10\n`), /手机号/);
});

test('业务用例 12（样例汇总）：8 项、紧急 3 本周 2 排期 3、金额合计 22980、P0 2/P1 4/P2 2', () => {
  const rows = parseFollowupCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeFollowup(rows);
  assert.equal(result.summary.total, 8);
  assert.equal(result.summary.urgent_count, 3);
  assert.equal(result.summary.this_week_count, 2);
  assert.equal(result.summary.later_count, 3);
  assert.equal(result.summary.today_count, 1);
  assert.equal(result.summary.untouched_count, 2);
  assert.equal(result.summary.large_count, 2);
  assert.equal(result.summary.amount_total, 22980);
  assert.equal(result.summary.p0_count, 2);
  assert.equal(result.summary.p1_count, 4);
  assert.equal(result.summary.p2_count, 2);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'followup-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 2);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微跟进到期雷达'));
  assert.ok(markdown.includes('fu-a04'));
  assert.ok(markdown.includes('边界'));
});
