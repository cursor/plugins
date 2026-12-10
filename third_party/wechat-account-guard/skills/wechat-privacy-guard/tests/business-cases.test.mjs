import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzePrivacy,
  parsePrivacyCsv,
  reviewGrade,
  priorityOf,
} from '../scripts/privacy-audit.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'privacy-audit.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'privacy-sample.csv');

function row(code, category, state, reviewDays, incidents) {
  return {
    item_code: code,
    category,
    setting_state: state,
    last_review_days: reviewDays,
    incident_count: incidents,
  };
}

test('业务用例 1（已落实且近期复查）：on + ≤90 天 → P2', () => {
  const result = analyzePrivacy([row('pv-a01', 'settings', 'on', 30, 0)]);
  const entry = result.items[0];
  assert.equal(entry.review, 'ok');
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
});

test('业务用例 2（设置未落实）：off → 设置未落实、P1', () => {
  const result = analyzePrivacy([row('pv-a02', 'authorization', 'off', 20, 0)]);
  const entry = result.items[0];
  assert.ok(entry.risks.includes('设置未落实'));
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('开启')));
});

test('业务用例 3（P0）：未落实 + 已发生风险 → P0', () => {
  const result = analyzePrivacy([row('pv-a03', 'settings', 'off', 200, 2)]);
  const entry = result.items[0];
  assert.ok(entry.risks.includes('已发生风险'));
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('止损') || action.includes('举报')));
});

test('业务用例 4（复查到期）：91–180 天 → 复查到期、P1', () => {
  const result = analyzePrivacy([row('pv-a04', 'chat', 'on', 100, 0)]);
  const entry = result.items[0];
  assert.equal(entry.review, 'due');
  assert.ok(entry.risks.includes('复查到期'));
  assert.equal(entry.priority, 'P1');
});

test('业务用例 5（部分落实）：partial → P1，需补齐配置', () => {
  const result = analyzePrivacy([row('pv-a05', 'device', 'partial', 60, 0)]);
  const entry = result.items[0];
  assert.ok(entry.risks.includes('部分落实'));
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('补齐')));
});

test('业务用例 6（复查超期）：>180 天 → 复查超期、P1', () => {
  const result = analyzePrivacy([row('pv-a06', 'report', 'on', 220, 0)]);
  const entry = result.items[0];
  assert.equal(entry.review, 'overdue');
  assert.ok(entry.risks.includes('复查超期'));
  assert.equal(entry.priority, 'P1');
});

test('业务用例 7（边界）：已发生风险但设置已落实 → P1 而非 P0', () => {
  const result = analyzePrivacy([row('pv-a09', 'chat', 'on', 15, 1)]);
  const entry = result.items[0];
  assert.ok(entry.risks.includes('已发生风险'));
  assert.equal(entry.setting_state, 'on');
  assert.equal(entry.priority, 'P1');
});

test('业务用例 8（无风险项）：默认动作纳入月度巡检', () => {
  const result = analyzePrivacy([row('pv-a10', 'authorization', 'on', 5, 0)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, []);
  assert.ok(entry.actions.some((action) => action.includes('月度巡检')));
});

test('业务用例 9（重复自查项）：同一 item_code 重复直接报错', () => {
  const csv = 'item_code,category,setting_state,last_review_days,incident_count\npv-d01,settings,on,10,0\npv-d01,settings,on,10,0\n';
  assert.throws(() => parsePrivacyCsv(csv), /item_code 重复/);
});

test('业务用例 10（缺失列）：缺少 incident_count 明确报错', () => {
  const csv = 'item_code,category,setting_state,last_review_days\npv-e01,settings,on,10\n';
  assert.throws(() => parsePrivacyCsv(csv), /缺少必填列：incident_count/);
});

test('业务用例 11（脏数据）：非法分类、非法状态、负数天数、手机号代号均拒绝', () => {
  const base = 'item_code,category,setting_state,last_review_days,incident_count\n';
  assert.throws(() => parsePrivacyCsv(`${base}pv-f01,other,on,10,0\n`), /category/);
  assert.throws(() => parsePrivacyCsv(`${base}pv-f02,settings,closed,10,0\n`), /setting_state/);
  assert.throws(() => parsePrivacyCsv(`${base}pv-f03,settings,on,-10,0\n`), /last_review_days/);
  assert.throws(() => parsePrivacyCsv(`${base}13800138000,settings,on,10,0\n`), /手机号/);
});

test('业务用例 12（样例汇总）：8 项自查、未落实 3 项、已发生风险 2 项、P0 2 项', () => {
  const rows = parsePrivacyCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzePrivacy(rows);
  assert.equal(result.summary.total, 8);
  assert.equal(result.summary.on_count, 4);
  assert.equal(result.summary.partial_count, 1);
  assert.equal(result.summary.off_count, 3);
  assert.equal(result.summary.incident_items, 2);
  assert.equal(result.summary.review_ok, 5);
  assert.equal(result.summary.review_due, 1);
  assert.equal(result.summary.review_overdue, 2);
  assert.equal(result.summary.p0_count, 2);
  assert.equal(result.summary.p1_count, 4);
  assert.equal(result.summary.p2_count, 2);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'privacy-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 2);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微隐私安全自查报告'));
  assert.ok(markdown.includes('pv-a03'));
  assert.ok(markdown.includes('边界'));
});

test('reviewGrade / priorityOf：边界天数与 P0 判定正确', () => {
  assert.equal(reviewGrade(90), 'ok');
  assert.equal(reviewGrade(91), 'due');
  assert.equal(reviewGrade(180), 'due');
  assert.equal(reviewGrade(181), 'overdue');
  assert.equal(priorityOf({ risks: [], setting_state: 'off', incident_count: 1 }), 'P0');
  assert.equal(priorityOf({ risks: ['设置未落实'], setting_state: 'off', incident_count: 0 }), 'P1');
});
