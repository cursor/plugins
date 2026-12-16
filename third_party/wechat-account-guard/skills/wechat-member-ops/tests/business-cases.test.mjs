import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeMembers,
  parseMemberCsv,
  priorityOf,
} from '../scripts/member-tier.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'member-tier.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'member-sample.csv');

function row(code, tier, points, lastPurchaseDays, yearSpend, expiring) {
  return { member_code: code, tier, points, last_purchase_days: lastPurchaseDays, year_spend_yuan: yearSpend, expiring_points: expiring };
}

test('业务用例 1（VIP 流失）：vip 且 120 天未复购 → P0，当天召回', () => {
  const result = analyzeMembers([row('mb-b01', 'vip', 8000, 120, 12000, 500)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['流失预警', '积分将过期', '大额会员']);
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('当天')));
});

test('业务用例 2（普通流失）：normal 且 150 天未复购 → P1，7 天内召回', () => {
  const result = analyzeMembers([row('mb-b02', 'normal', 2400, 150, 3500, 0)]);
  const entry = result.items[0];
  assert.ok(entry.risks.includes('流失预警'));
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('7 天内')));
});

test('业务用例 3（流失边界）：90 天不算流失，91 天算', () => {
  const edge = analyzeMembers([row('mb-b03', 'normal', 100, 90, 500, 0)]);
  assert.deepEqual(edge.items[0].risks, []);
  const over = analyzeMembers([row('mb-b04', 'normal', 100, 91, 500, 0)]);
  assert.ok(over.items[0].risks.includes('流失预警'));
});

test('业务用例 4（大额边界）：年消费 10000 算大额，9999.99 不算', () => {
  const at = analyzeMembers([row('mb-b05', 'normal', 100, 10, 10000, 0)]);
  assert.ok(at.items[0].risks.includes('大额会员'));
  const under = analyzeMembers([row('mb-b06', 'normal', 100, 10, 9999.99, 0)]);
  assert.deepEqual(under.items[0].risks, []);
  assert.equal(under.items[0].priority, 'P2');
});

test('业务用例 5（积分将过期）：过期积分 >0 → P1', () => {
  const result = analyzeMembers([row('mb-b07', 'new', 500, 2, 300, 200)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['积分将过期']);
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('兑换')));
});

test('业务用例 6（一致性）：过期积分大于积分总额直接报错', () => {
  const csv = 'member_code,tier,points,last_purchase_days,year_spend_yuan,expiring_points\nmb-c01,new,100,10,300,200\n';
  assert.throws(() => parseMemberCsv(csv), /expiring_points 不能大于 points/);
});

test('业务用例 7（健康会员）：无风险 → P2', () => {
  const result = analyzeMembers([row('mb-a08', 'vip', 500, 60, 9800, 0)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
});

test('业务用例 8（优先级口径）：VIP流失 P0、任一风险 P1、健康 P2', () => {
  assert.equal(priorityOf(row('mb-b08', 'vip', 100, 91, 500, 0)), 'P0');
  assert.equal(priorityOf(row('mb-b09', 'normal', 100, 91, 500, 0)), 'P1');
  assert.equal(priorityOf(row('mb-b10', 'new', 100, 91, 500, 0)), 'P1');
  assert.equal(priorityOf(row('mb-b11', 'vip', 100, 60, 9800, 0)), 'P2');
});

test('业务用例 9（重复会员）：同一 member_code 重复直接报错', () => {
  const csv = 'member_code,tier,points,last_purchase_days,year_spend_yuan,expiring_points\nmb-d01,vip,100,10,500,0\nmb-d01,vip,100,10,500,0\n';
  assert.throws(() => parseMemberCsv(csv), /member_code 重复/);
});

test('业务用例 10（缺失列）：缺少 tier 明确报错', () => {
  const csv = 'member_code,points,last_purchase_days,year_spend_yuan,expiring_points\nmb-e01,100,10,500,0\n';
  assert.throws(() => parseMemberCsv(csv), /缺少必填列：tier/);
});

test('业务用例 11（脏数据）：非法分层、非法整数、非法金额、手机号代号均拒绝', () => {
  const base = 'member_code,tier,points,last_purchase_days,year_spend_yuan,expiring_points\n';
  assert.throws(() => parseMemberCsv(`${base}mb-f01,gold,100,10,500,0\n`), /tier/);
  assert.throws(() => parseMemberCsv(`${base}mb-f02,vip,abc,10,500,0\n`), /points/);
  assert.throws(() => parseMemberCsv(`${base}mb-f03,vip,100,10,-5,0\n`), /year_spend_yuan/);
  assert.throws(() => parseMemberCsv(`${base}13800138000,vip,100,10,500,0\n`), /手机号/);
});

test('业务用例 12（样例汇总）：8 名会员、流失 3、过期 3、大额 2、P0 1/P1 4/P2 3', () => {
  const rows = parseMemberCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeMembers(rows);
  const s = result.summary;
  assert.equal(s.total, 8);
  assert.equal(s.vip_count, 3);
  assert.equal(s.normal_count, 3);
  assert.equal(s.new_count, 2);
  assert.equal(s.churn_count, 3);
  assert.equal(s.expiring_count, 3);
  assert.equal(s.large_count, 2);
  assert.equal(s.points_total, 15350);
  assert.equal(s.expiring_points_total, 1700);
  assert.equal(s.year_spend_total, 49800);
  assert.equal(s.p0_count, 1);
  assert.equal(s.p1_count, 4);
  assert.equal(s.p2_count, 3);
});

test('业务用例 13（分层汇总）：VIP 层 3 人流失 1 人，年消费合计 40400 元', () => {
  const rows = parseMemberCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeMembers(rows);
  const vip = result.summary.by_tier.vip;
  assert.equal(vip.count, 3);
  assert.equal(vip.churn_count, 1);
  assert.equal(vip.points_total, 11700);
  assert.equal(vip.year_spend_total, 40400);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'member-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 1);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微会员复购与流失预警报告'));
  assert.ok(markdown.includes('mb-a04'));
  assert.ok(markdown.includes('边界'));
});
