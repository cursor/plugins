import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeScorecard,
  parseScorecardCsv,
  speedScore,
  satScore,
  complaintScore,
  volumeScore,
  gradeOf,
} from '../scripts/scorecard.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'scorecard.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'scorecard-sample.csv');

function row(code, orders, target, minutes, csat, complaints) {
  return {
    member_code: code,
    order_count: orders,
    target_orders: target,
    avg_response_minutes: minutes,
    csat_score: csat,
    complaint_count: complaints,
  };
}

test('业务用例 1（全优）：达标+快响应+高满意度+零投诉 → 100 分 A、P2', () => {
  const result = analyzeScorecard([row('sc-a01', 40, 40, 3, 4.9, 0)]);
  const entry = result.members[0];
  assert.equal(entry.score, 100);
  assert.equal(entry.grade, 'A');
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
});

test('业务用例 2（B 级但无风险）：87.5 → 88 分 B、P2', () => {
  const result = analyzeScorecard([row('sc-a02', 35, 40, 8, 4.6, 0)]);
  const entry = result.members[0];
  assert.equal(entry.score, 88);
  assert.equal(entry.grade, 'B');
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
});

test('业务用例 3（多风险）：慢响应+低满意度+未达标 → 70 分 C、P1', () => {
  const result = analyzeScorecard([row('sc-a03', 30, 40, 20, 4.3, 1)]);
  const entry = result.members[0];
  assert.equal(entry.score, 70);
  assert.equal(entry.grade, 'C');
  assert.ok(entry.risks.includes('时效偏慢'));
  assert.ok(entry.risks.includes('满意度偏低'));
  assert.ok(entry.risks.includes('未达目标'));
  assert.equal(entry.priority, 'P1');
});

test('业务用例 4（P0）：投诉 ≥2 次 → P0，当周专项复盘', () => {
  const result = analyzeScorecard([row('sc-a04', 45, 40, 4, 4.8, 2)]);
  const entry = result.members[0];
  assert.ok(entry.risks.includes('投诉集中'));
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('投诉')));
});

test('业务用例 5（单次投诉+未达标）：1 次投诉且量 62.5% → P1 而非 P0', () => {
  const result = analyzeScorecard([row('sc-a07', 25, 40, 10, 4.6, 1)]);
  const entry = result.members[0];
  assert.equal(entry.complaint, 80);
  assert.ok(entry.risks.includes('未达目标'));
  assert.equal(entry.priority, 'P1');
});

test('业务用例 6（量分边界）：80% 达标 → 80 分', () => {
  assert.equal(volumeScore(32, 40), 80);
  assert.equal(volumeScore(31, 40), 60);
  assert.equal(volumeScore(40, 40), 100);
});

test('业务用例 7（评分函数边界）：时效与满意度阈值正确', () => {
  assert.equal(speedScore(5), 100);
  assert.equal(speedScore(6), 80);
  assert.equal(speedScore(16), 60);
  assert.equal(satScore(4.8), 100);
  assert.equal(satScore(4.79), 90);
  assert.equal(satScore(4.0), 80);
  assert.equal(satScore(3.9), 60);
  assert.equal(complaintScore(0), 100);
  assert.equal(complaintScore(1), 80);
  assert.equal(complaintScore(2), 60);
  assert.equal(gradeOf(90), 'A');
  assert.equal(gradeOf(89), 'B');
  assert.equal(gradeOf(70), 'C');
  assert.equal(gradeOf(69), 'D');
});

test('业务用例 8（无风险动作）：默认纳入下周复盘', () => {
  const result = analyzeScorecard([row('sc-a08', 42, 40, 5, 4.9, 0)]);
  const entry = result.members[0];
  assert.ok(entry.actions.some((action) => action.includes('复盘')));
});

test('业务用例 9（重复成员）：同一 member_code 重复直接报错', () => {
  const csv = 'member_code,order_count,target_orders,avg_response_minutes,csat_score,complaint_count\nsc-d01,10,10,5,4.9,0\nsc-d01,10,10,5,4.9,0\n';
  assert.throws(() => parseScorecardCsv(csv), /member_code 重复/);
});

test('业务用例 10（缺失列）：缺少 csat_score 明确报错', () => {
  const csv = 'member_code,order_count,target_orders,avg_response_minutes,complaint_count\nsc-e01,10,10,5,0\n';
  assert.throws(() => parseScorecardCsv(csv), /缺少必填列：csat_score/);
});

test('业务用例 11（脏数据）：CSAT 超 5、目标为 0、负数、手机号代号均拒绝', () => {
  const base = 'member_code,order_count,target_orders,avg_response_minutes,csat_score,complaint_count\n';
  assert.throws(() => parseScorecardCsv(`${base}sc-f01,10,10,5,5.5,0\n`), /csat_score/);
  assert.throws(() => parseScorecardCsv(`${base}sc-f02,10,0,5,4.9,0\n`), /target_orders/);
  assert.throws(() => parseScorecardCsv(`${base}sc-f03,10,10,-5,4.9,0\n`), /avg_response_minutes/);
  assert.throws(() => parseScorecardCsv(`${base}13800138000,10,10,5,4.9,0\n`), /手机号/);
});

test('业务用例 12（样例汇总）：8 人、A 3 人、平均分 87.1、投诉 4 次、P0 1 人', () => {
  const rows = parseScorecardCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeScorecard(rows);
  assert.equal(result.summary.total, 8);
  assert.equal(result.summary.grade_a, 3);
  assert.equal(result.summary.grade_b, 3);
  assert.equal(result.summary.grade_c, 2);
  assert.equal(result.summary.grade_d, 0);
  assert.equal(result.summary.avg_score, 87.1);
  assert.equal(result.summary.complaint_total, 4);
  assert.equal(result.summary.p0_count, 1);
  assert.equal(result.summary.p1_count, 3);
  assert.equal(result.summary.p2_count, 4);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'scorecard-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.members.length, 8);
  assert.equal(data.summary.p0_count, 1);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微团队服务评分卡'));
  assert.ok(markdown.includes('sc-a04'));
  assert.ok(markdown.includes('边界'));
});
