import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeSelections,
  parseSelectionCsv,
  priorityOf,
} from '../scripts/selector.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'selector.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'selection-sample.csv');

function row(code, category, weight, personal, wecom) {
  return { req_code: code, category, weight, personal_score: personal, wecom_score: wecom };
}

test('业务用例 1（关键项分歧）：权重 5 分差 4 → P0，需人工评审', () => {
  const result = analyzeSelections([row('rq-b01', 'compliance', 5, 5, 1)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['关键项分歧']);
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('人工评审')));
});

test('业务用例 2（分歧边界）：权重 4 分差 3 → P0；权重 4 分差 2 → 非 P0', () => {
  const at = analyzeSelections([row('rq-b02', 'team', 4, 2, 5)]);
  assert.deepEqual(at.items[0].risks, ['关键项分歧']);
  const under = analyzeSelections([row('rq-b03', 'team', 4, 3, 5)]);
  assert.deepEqual(under.items[0].risks, []);
  assert.equal(under.items[0].priority, 'P2');
});

test('业务用例 3（权重边界）：权重 3 分差 4 → 不算关键项分歧', () => {
  const result = analyzeSelections([row('rq-b04', 'cost', 3, 1, 5)]);
  assert.deepEqual(result.items[0].risks, []);
  assert.equal(result.items[0].priority, 'P2');
});

test('业务用例 4（无区分度）：分差 0 → P1', () => {
  const result = analyzeSelections([row('rq-b05', 'migration', 3, 4, 4)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['无区分度']);
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('拍脑袋')));
});

test('业务用例 5（低权重）：权重 ≤2 → P1', () => {
  const result = analyzeSelections([row('rq-b06', 'features', 1, 3, 2)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['低权重']);
  assert.equal(entry.priority, 'P1');
});

test('业务用例 6（低权重+无区分度叠加）：权重 2 分差 0 → 两个风险', () => {
  const result = analyzeSelections([row('rq-b07', 'compliance', 2, 4, 4)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['无区分度', '低权重']);
  assert.equal(entry.priority, 'P1');
});

test('业务用例 7（优先级口径）：关键分歧 P0、其他风险 P1、依据充分 P2', () => {
  assert.equal(priorityOf(row('rq-b08', 'compliance', 5, 5, 1)), 'P0');
  assert.equal(priorityOf(row('rq-b09', 'migration', 3, 4, 4)), 'P1');
  assert.equal(priorityOf(row('rq-b10', 'features', 1, 3, 2)), 'P1');
  assert.equal(priorityOf(row('rq-b11', 'cost', 4, 3, 5)), 'P2');
});

test('业务用例 8（持平判断）：加权总分相等 → recommendation = tie', () => {
  const result = analyzeSelections([row('rq-b12', 'features', 5, 3, 3)]);
  assert.equal(result.summary.recommendation, 'tie');
});

test('业务用例 9（校验）：得分 6、权重 0、权重 6 均拒绝', () => {
  const base = 'req_code,category,weight,personal_score,wecom_score\n';
  assert.throws(() => parseSelectionCsv(`${base}rq-c01,features,5,6,3\n`), /personal_score/);
  assert.throws(() => parseSelectionCsv(`${base}rq-c02,features,0,3,3\n`), /weight/);
  assert.throws(() => parseSelectionCsv(`${base}rq-c03,features,6,3,3\n`), /weight/);
});

test('业务用例 10（重复需求项）：同一 req_code 重复直接报错', () => {
  const csv = 'req_code,category,weight,personal_score,wecom_score\nrq-d01,features,3,4,2\nrq-d01,features,3,4,2\n';
  assert.throws(() => parseSelectionCsv(csv), /req_code 重复/);
});

test('业务用例 11（缺失列）：缺少 wecom_score 明确报错', () => {
  const csv = 'req_code,category,weight,personal_score\nrq-e01,features,3,4\n';
  assert.throws(() => parseSelectionCsv(csv), /缺少必填列：wecom_score/);
});

test('业务用例 12（脏数据）：非法类别、非法代号均拒绝', () => {
  const base = 'req_code,category,weight,personal_score,wecom_score\n';
  assert.throws(() => parseSelectionCsv(`${base}rq-f01,security,3,4,2\n`), /category/);
  assert.throws(() => parseSelectionCsv(`${base}13800138000,features,3,4,2\n`), /手机号/);
});

test('业务用例 13（样例汇总）：个微 107 / 企微 102（满分 145），倾向个微，P0 2', () => {
  const rows = parseSelectionCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeSelections(rows);
  const s = result.summary;
  assert.equal(s.total, 8);
  assert.equal(s.personal_total, 107);
  assert.equal(s.wecom_total, 102);
  assert.equal(s.max_total, 145);
  assert.equal(s.personal_rate, 73.8);
  assert.equal(s.wecom_rate, 70.3);
  assert.equal(s.recommendation, 'personal');
  assert.equal(s.critical_count, 2);
  assert.equal(s.no_diff_count, 1);
  assert.equal(s.low_weight_count, 2);
  assert.equal(s.p0_count, 2);
  assert.equal(s.p1_count, 2);
  assert.equal(s.p2_count, 4);
  assert.equal(s.by_category.compliance.count, 2);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'select-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 2);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微企微选型评估报告'));
  assert.ok(markdown.includes('rq-a01'));
  assert.ok(markdown.includes('边界'));
});
