import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeHandover,
  parseHandoverCsv,
  priorityOf,
} from '../scripts/handover-check.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'handover-check.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'handover-sample.csv');

function row(code, category, status, remainingDays) {
  return {
    item_code: code,
    category,
    status,
    remaining_days: remainingDays,
  };
}

test('业务用例 1（已完成）：done → P2，复核凭证', () => {
  const result = analyzeHandover([row('hv-a01', 'account', 'done', 10)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
  assert.ok(entry.actions.some((action) => action.includes('复核')));
});

test('业务用例 2（普通待办）：pending 且剩余 >3 天 → 待办未完成、P1', () => {
  const result = analyzeHandover([row('hv-a04', 'document', 'pending', 7)]);
  const entry = result.items[0];
  assert.ok(entry.risks.includes('待办未完成'));
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('72 小时')));
});

test('业务用例 3（交接急迫）：pending 且剩余正好 3 天 → P0', () => {
  const result = analyzeHandover([row('hv-b01', 'customer', 'pending', 3)]);
  const entry = result.items[0];
  assert.ok(entry.risks.includes('交接急迫'));
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('当天')));
});

test('业务用例 4（阻塞）：blocked → P0，当天上报', () => {
  const result = analyzeHandover([row('hv-a05', 'customer', 'blocked', 5)]);
  const entry = result.items[0];
  assert.ok(entry.risks.includes('交接阻塞'));
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('上报')));
});

test('业务用例 5（边界）：剩余 4 天 pending → P1 而非 P0', () => {
  const result = analyzeHandover([row('hv-b02', 'device', 'pending', 4)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['待办未完成']);
  assert.equal(entry.priority, 'P1');
});

test('业务用例 6（急迫边界）：剩余 0 天 pending → P0', () => {
  const result = analyzeHandover([row('hv-b03', 'account', 'pending', 0)]);
  const entry = result.items[0];
  assert.ok(entry.risks.includes('交接急迫'));
  assert.equal(entry.priority, 'P0');
});

test('业务用例 7（阻塞优先于急迫语义）：blocked 始终 P0', () => {
  assert.equal(priorityOf({ status: 'blocked', remaining_days: 30, risks: ['交接阻塞'] }), 'P0');
  assert.equal(priorityOf({ status: 'pending', remaining_days: 1, risks: ['待办未完成', '交接急迫'] }), 'P0');
  assert.equal(priorityOf({ status: 'pending', remaining_days: 10, risks: ['待办未完成'] }), 'P1');
  assert.equal(priorityOf({ status: 'done', remaining_days: 1, risks: [] }), 'P2');
});

test('业务用例 8（完成率口径）：done / total 百分比', () => {
  const result = analyzeHandover([row('hv-c01', 'other', 'done', 5), row('hv-c02', 'other', 'done', 5), row('hv-c03', 'other', 'pending', 9), row('hv-c04', 'other', 'pending', 9)]);
  assert.equal(result.summary.completion_rate, 50);
});

test('业务用例 9（重复项）：同一 item_code 重复直接报错', () => {
  const csv = 'item_code,category,status,remaining_days\nhv-d01,account,done,10\nhv-d01,account,done,10\n';
  assert.throws(() => parseHandoverCsv(csv), /item_code 重复/);
});

test('业务用例 10（缺失列）：缺少 remaining_days 明确报错', () => {
  const csv = 'item_code,category,status\nhv-e01,account,done\n';
  assert.throws(() => parseHandoverCsv(csv), /缺少必填列：remaining_days/);
});

test('业务用例 11（脏数据）：非法分类、非法状态、负数天数、手机号代号均拒绝', () => {
  const base = 'item_code,category,status,remaining_days\n';
  assert.throws(() => parseHandoverCsv(`${base}hv-f01,salary,done,10\n`), /category/);
  assert.throws(() => parseHandoverCsv(`${base}hv-f02,account,doing,10\n`), /status/);
  assert.throws(() => parseHandoverCsv(`${base}hv-f03,account,done,-3\n`), /remaining_days/);
  assert.throws(() => parseHandoverCsv(`${base}13800138000,account,done,10\n`), /手机号/);
});

test('业务用例 12（样例汇总）：8 项交接、完成率 37.5%、急迫 2 项、P0 3 项', () => {
  const rows = parseHandoverCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeHandover(rows);
  assert.equal(result.summary.total, 8);
  assert.equal(result.summary.done_count, 3);
  assert.equal(result.summary.pending_count, 4);
  assert.equal(result.summary.blocked_count, 1);
  assert.equal(result.summary.urgent_count, 2);
  assert.equal(result.summary.completion_rate, 37.5);
  assert.equal(result.summary.p0_count, 3);
  assert.equal(result.summary.p1_count, 2);
  assert.equal(result.summary.p2_count, 3);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'handover-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 3);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微离职交接盘点报告'));
  assert.ok(markdown.includes('hv-a05'));
  assert.ok(markdown.includes('边界'));
});
