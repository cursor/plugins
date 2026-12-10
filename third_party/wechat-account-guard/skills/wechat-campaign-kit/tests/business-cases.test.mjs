import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeCampaigns,
  parseCampaignCsv,
  priorityOf,
} from '../scripts/campaign-planner.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'campaign-planner.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'campaign-sample.csv');

function row(code, budget, target, actual, cost, compliance) {
  return { campaign_code: code, budget_yuan: budget, target_adds: target, actual_adds: actual, cost_yuan: cost, compliance_check: compliance };
}

test('业务用例 1（合规一票否决）：fail → P0，即使预算与达标都正常', () => {
  const result = analyzeCampaigns([row('cp-b01', 2500, 150, 150, 2450, 'fail')]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['合规未过']);
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('整改')));
});

test('业务用例 2（达标 80% 边界）：正好 80% 不算未达标；低于算', () => {
  const edge = analyzeCampaigns([row('cp-b02', 2000, 150, 120, 1900, 'pass')]);
  assert.deepEqual(edge.items[0].risks, []);
  assert.equal(edge.items[0].priority, 'P2');
  const miss = analyzeCampaigns([row('cp-b03', 2000, 150, 119, 1900, 'pass')]);
  assert.deepEqual(miss.items[0].risks, ['加人未达标']);
});

test('业务用例 3（预算超支边界）：花费等于预算不算；超一块算', () => {
  const edge = analyzeCampaigns([row('cp-b04', 1500, 100, 110, 1500, 'pass')]);
  assert.deepEqual(edge.items[0].risks, []);
  const over = analyzeCampaigns([row('cp-b05', 1500, 100, 110, 1500.01, 'pass')]);
  assert.deepEqual(over.items[0].risks, ['预算超支']);
  assert.equal(over.items[0].priority, 'P1');
});

test('业务用例 4（多风险）：fail + 超支 + 未达标 → P0 且带整改动作', () => {
  const result = analyzeCampaigns([row('cp-a02', 5000, 300, 180, 5600, 'fail')]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['预算超支', '加人未达标', '合规未过']);
  assert.equal(entry.priority, 'P0');
});

test('业务用例 5（待审查）：pending 不算合规未过，但提示排期检查', () => {
  const result = analyzeCampaigns([row('cp-a05', 800, 50, 60, 700, 'pending')]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
  assert.ok(entry.actions.some((action) => action.includes('合规检查')));
});

test('业务用例 6（优先级口径）：合规 fail 恒为 P0', () => {
  assert.equal(priorityOf(row('cp-b06', 1000, 100, 100, 100, 'fail')), 'P0');
  assert.equal(priorityOf(row('cp-b07', 1000, 100, 50, 1200, 'pass')), 'P1');
  assert.equal(priorityOf(row('cp-b08', 1000, 100, 100, 900, 'pass')), 'P2');
});

test('业务用例 7（达标率口径）：按目标计算，保留 1 位小数', () => {
  const result = analyzeCampaigns([row('cp-b09', 3000, 200, 230, 2800, 'pass')]);
  assert.equal(result.items[0].achievement_rate, 115);
});

test('业务用例 8（零目标）：目标为 0 时达标率输出为空且不算未达标', () => {
  const result = analyzeCampaigns([row('cp-b10', 500, 0, 0, 300, 'pass')]);
  assert.equal(result.items[0].achievement_rate, null);
  assert.equal(result.items[0].priority, 'P2');
});

test('业务用例 9（重复活动）：同一 campaign_code 重复直接报错', () => {
  const csv = 'campaign_code,budget_yuan,target_adds,actual_adds,cost_yuan,compliance_check\ncp-c01,1000,100,100,900,pass\ncp-c01,1000,100,100,900,pass\n';
  assert.throws(() => parseCampaignCsv(csv), /campaign_code 重复/);
});

test('业务用例 10（缺失列）：缺少 compliance_check 明确报错', () => {
  const csv = 'campaign_code,budget_yuan,target_adds,actual_adds,cost_yuan\ncp-d01,1000,100,100,900\n';
  assert.throws(() => parseCampaignCsv(csv), /缺少必填列：compliance_check/);
});

test('业务用例 11（脏数据）：非法合规值、负数、坏金额、手机号代号均拒绝', () => {
  const base = 'campaign_code,budget_yuan,target_adds,actual_adds,cost_yuan,compliance_check\n';
  assert.throws(() => parseCampaignCsv(`${base}cp-e01,1000,100,100,900,maybe\n`), /compliance_check/);
  assert.throws(() => parseCampaignCsv(`${base}cp-e02,-1000,100,100,900,pass\n`), /budget_yuan/);
  assert.throws(() => parseCampaignCsv(`${base}cp-e03,1000,10.5,100,900,pass\n`), /target_adds/);
  assert.throws(() => parseCampaignCsv(`${base}13800138000,1000,100,100,900,pass\n`), /手机号/);
});

test('业务用例 12（样例汇总）：8 个活动、预算 20000 / 花费 20250、达标率 88.3%、P0 2/P1 3/P2 3', () => {
  const rows = parseCampaignCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeCampaigns(rows);
  assert.equal(result.summary.total, 8);
  assert.equal(result.summary.budget_total, 20000);
  assert.equal(result.summary.cost_total, 20250);
  assert.equal(result.summary.target_adds_total, 1280);
  assert.equal(result.summary.actual_adds_total, 1130);
  assert.equal(result.summary.overall_achievement_rate, 88.3);
  assert.equal(result.summary.cost_per_add, 17.92);
  assert.equal(result.summary.overspend_count, 3);
  assert.equal(result.summary.underachieve_count, 3);
  assert.equal(result.summary.compliance_fail_count, 2);
  assert.equal(result.summary.compliance_pending_count, 1);
  assert.equal(result.summary.p0_count, 2);
  assert.equal(result.summary.p1_count, 3);
  assert.equal(result.summary.p2_count, 3);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'campaign-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 2);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微活动台账诊断报告'));
  assert.ok(markdown.includes('cp-a02'));
  assert.ok(markdown.includes('边界'));
});
