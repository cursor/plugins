import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeTraining,
  parseTrainingCsv,
  priorityOf,
} from '../scripts/training-plan.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'training-plan.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'training-sample.csv');

function row(code, mastered, total, done, required, quiz) {
  return { member_code: code, scripts_mastered: mastered, scripts_total: total, drills_done: done, drills_required: required, quiz_score: quiz };
}

test('业务用例 1（考核红线）：考核 55 分 → P0 本周补考', () => {
  const result = analyzeTraining([row('tt-b01', 6, 10, 1, 4, 55)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['掌握不足', '陪练未完成', '考核不过']);
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('补考')));
});

test('业务用例 2（考核边界）：60 分不进 P0 但考核不过；80 分过关', () => {
  const at60 = analyzeTraining([row('tt-b02', 10, 10, 4, 4, 60)]);
  assert.deepEqual(at60.items[0].risks, ['考核不过']);
  assert.equal(at60.items[0].priority, 'P1');
  const at80 = analyzeTraining([row('tt-b03', 10, 10, 4, 4, 80)]);
  assert.deepEqual(at80.items[0].risks, []);
  assert.equal(at80.items[0].priority, 'P2');
});

test('业务用例 3（掌握边界）：正好 80% 不算不足；79% 算', () => {
  const at = analyzeTraining([row('tt-b04', 8, 10, 4, 4, 85)]);
  assert.deepEqual(at.items[0].risks, []);
  const under = analyzeTraining([row('tt-b05', 7, 10, 4, 4, 85)]);
  assert.deepEqual(under.items[0].risks, ['掌握不足']);
  assert.equal(under.items[0].priority, 'P1');
});

test('业务用例 4（陪练未完成）：已练 < 应练 → P1', () => {
  const result = analyzeTraining([row('tt-b06', 10, 10, 2, 4, 88)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['陪练未完成']);
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('补齐')));
});

test('业务用例 5（健康成员）：全达标 → P2', () => {
  const result = analyzeTraining([row('tt-a05', 10, 10, 4, 4, 82)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
});

test('业务用例 6（优先级口径）：考核<60 P0、其他风险 P1、达标 P2', () => {
  assert.equal(priorityOf(row('tt-b07', 5, 10, 2, 4, 55)), 'P0');
  assert.equal(priorityOf(row('tt-b08', 10, 10, 2, 4, 88)), 'P1');
  assert.equal(priorityOf(row('tt-b09', 7, 10, 4, 4, 78)), 'P1');
  assert.equal(priorityOf(row('tt-b10', 10, 10, 4, 4, 90)), 'P2');
});

test('业务用例 7（一致性）：掌握数大于总数直接报错；考核分 >100 拒绝', () => {
  const base = 'member_code,scripts_mastered,scripts_total,drills_done,drills_required,quiz_score\n';
  assert.throws(() => parseTrainingCsv(`${base}tt-c01,11,10,4,4,85\n`), /scripts_mastered 不能大于 scripts_total/);
  assert.throws(() => parseTrainingCsv(`${base}tt-c02,8,10,4,4,105\n`), /quiz_score/);
});

test('业务用例 8（重复成员）：同一 member_code 重复直接报错', () => {
  const csv = 'member_code,scripts_mastered,scripts_total,drills_done,drills_required,quiz_score\ntt-d01,8,10,4,4,85\ntt-d01,8,10,4,4,85\n';
  assert.throws(() => parseTrainingCsv(csv), /member_code 重复/);
});

test('业务用例 9（缺失列）：缺少 quiz_score 明确报错', () => {
  const csv = 'member_code,scripts_mastered,scripts_total,drills_done,drills_required\ntt-e01,8,10,4,4\n';
  assert.throws(() => parseTrainingCsv(csv), /缺少必填列：quiz_score/);
});

test('业务用例 10（脏数据）：负数、非法数字、手机号代号均拒绝', () => {
  const base = 'member_code,scripts_mastered,scripts_total,drills_done,drills_required,quiz_score\n';
  assert.throws(() => parseTrainingCsv(`${base}tt-f01,-1,10,4,4,85\n`), /scripts_mastered/);
  assert.throws(() => parseTrainingCsv(`${base}tt-f02,8,abc,4,4,85\n`), /scripts_total/);
  assert.throws(() => parseTrainingCsv(`${base}13800138000,8,10,4,4,85\n`), /手机号/);
});

test('业务用例 11（样例汇总）：8 名成员、掌握率 77.5%、陪练完成率 71.9%、过关率 50%、P0 1', () => {
  const rows = parseTrainingCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeTraining(rows);
  const s = result.summary;
  assert.equal(s.total, 8);
  assert.equal(s.mastered_total, 62);
  assert.equal(s.total_scripts, 80);
  assert.equal(s.mastery_rate, 77.5);
  assert.equal(s.drills_done_total, 23);
  assert.equal(s.drills_required_total, 32);
  assert.equal(s.drills_completion_rate, 71.9);
  assert.equal(s.quiz_avg, 79);
  assert.equal(s.pass_rate, 50);
  assert.equal(s.under_60_count, 1);
  assert.equal(s.mastery_gap_count, 3);
  assert.equal(s.drills_gap_count, 5);
  assert.equal(s.quiz_fail_count, 4);
  assert.equal(s.p0_count, 1);
  assert.equal(s.p1_count, 5);
  assert.equal(s.p2_count, 2);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'training-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 1);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微话术培训与新人带教报告'));
  assert.ok(markdown.includes('tt-a04'));
  assert.ok(markdown.includes('边界'));
});
