import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeAudit,
  gradeOf,
  parseAuditCsv,
  riskTypesOf,
  scoreOf,
} from '../scripts/chat-audit.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'chat-audit.mjs');

function row(code, first, avg, promise, offPlatform, privacy, complaint) {
  return {
    conversation_code: code,
    first_response_minutes: first,
    avg_reply_minutes: avg,
    promise_count: promise,
    off_platform_count: offPlatform,
    privacy_leak_count: privacy,
    complaint_count: complaint,
  };
}

test('业务用例 1（A 级）：首响与回复达标、无风险 → 100 分 A', () => {
  const result = analyzeAudit([row('conv-a01', 12, 35, 0, 0, 0, 0)]);
  const entry = result.conversations[0];
  assert.equal(entry.score, 100);
  assert.equal(entry.grade, 'A');
  assert.equal(entry.status, 'pass');
  assert.deepEqual(entry.risks, []);
});

test('业务用例 2（B 级）：首响 45、回复 70、1 次承诺 → 72 分 B', () => {
  const result = analyzeAudit([row('conv-b02', 45, 70, 1, 0, 0, 0)]);
  const entry = result.conversations[0];
  assert.equal(entry.score, 72);
  assert.equal(entry.grade, 'B');
  assert.equal(entry.status, 'watch');
});

test('业务用例 3（C 级）：响应慢 + 1 次承诺 + 1 次投诉 → 62 分 C', () => {
  const result = analyzeAudit([row('conv-c03', 90, 100, 1, 0, 0, 1)]);
  const entry = result.conversations[0];
  assert.equal(entry.score, 62);
  assert.equal(entry.grade, 'C');
});

test('业务用例 4（D 级）：隐私/站外/多次承诺与投诉 → 0 分 D，进入风险清单', () => {
  const result = analyzeAudit([row('conv-d04', 180, 150, 2, 1, 1, 2)]);
  const entry = result.conversations[0];
  assert.equal(entry.score, 0);
  assert.equal(entry.grade, 'D');
  assert.equal(entry.status, 'risk');
  assert.ok(entry.risks.includes('隐私泄露'));
  assert.ok(entry.risks.includes('站外交易'));
});

test('业务用例 5（红线）：单次隐私泄露即进入风险清单', () => {
  const result = analyzeAudit([row('conv-p01', 10, 20, 0, 0, 1, 0)]);
  const entry = result.conversations[0];
  assert.equal(entry.grade, 'B');
  assert.equal(entry.status, 'risk');
  assert.ok(entry.actions.some((action) => action.includes('立即停止')));
});

test('业务用例 6（边界）：首响 30/31/120/121 与平均回复 60/61 扣分正确', () => {
  assert.equal(scoreOf(row('x', 30, 60, 0, 0, 0, 0)), 100);
  assert.equal(scoreOf(row('x', 31, 60, 0, 0, 0, 0)), 90);
  assert.equal(scoreOf(row('x', 120, 60, 0, 0, 0, 0)), 90);
  assert.equal(scoreOf(row('x', 121, 60, 0, 0, 0, 0)), 75);
  assert.equal(scoreOf(row('x', 10, 61, 0, 0, 0, 0)), 90);
});

test('业务用例 7（边界）：85/84、70/69、55/54 分级正确', () => {
  assert.equal(gradeOf(85), 'A');
  assert.equal(gradeOf(84), 'B');
  assert.equal(gradeOf(70), 'B');
  assert.equal(gradeOf(69), 'C');
  assert.equal(gradeOf(55), 'C');
  assert.equal(gradeOf(54), 'D');
});

test('业务用例 8（风险标签）：承诺 2 次、投诉 2 次、首响 >240 均触发', () => {
  assert.deepEqual(riskTypesOf(row('x', 10, 20, 2, 0, 0, 0)), ['虚假承诺']);
  assert.deepEqual(riskTypesOf(row('x', 10, 20, 0, 0, 0, 2)), ['投诉预警']);
  assert.deepEqual(riskTypesOf(row('x', 241, 20, 0, 0, 0, 0)), ['严重响应超时']);
});

test('业务用例 9（信息缺失）：CSV 缺列 → 抛出可读错误', () => {
  assert.throws(
    () => parseAuditCsv('conversation_code,first_response_minutes\nconv-a01,10\n'),
    /缺少必填列/,
  );
});

test('业务用例 10（脏数据与代号）：负数字段与手机号代号被拒绝', () => {
  assert.throws(
    () => parseAuditCsv('conversation_code,first_response_minutes,avg_reply_minutes,promise_count,off_platform_count,privacy_leak_count,complaint_count\nconv-a01,-1,20,0,0,0,0\n'),
    /first_response_minutes 不是非负整数/,
  );
  assert.throws(
    () => parseAuditCsv('conversation_code,first_response_minutes,avg_reply_minutes,promise_count,off_platform_count,privacy_leak_count,complaint_count\n13800138000,10,20,0,0,0,0\n'),
    /禁止使用手机号/,
  );
});

test('业务用例 11（汇总）：平均分、分级计数与风险会话数正确', () => {
  const result = analyzeAudit([
    row('conv-a01', 12, 35, 0, 0, 0, 0),
    row('conv-b02', 45, 70, 1, 0, 0, 0),
    row('conv-p01', 10, 20, 0, 0, 1, 0),
  ]);
  assert.equal(result.summary.total, 3);
  assert.equal(result.summary.avg_score, 84);
  assert.equal(result.summary.grades.A, 1);
  assert.equal(result.summary.grades.B, 2);
  assert.equal(result.summary.risk_count, 1);
});

test('CLI：正常输入输出 JSON；找不到文件时退出 1 且无堆栈', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'audit-cli-'));
  const input = path.join(dir, 'data.csv');
  fs.writeFileSync(
    input,
    'conversation_code,first_response_minutes,avg_reply_minutes,promise_count,off_platform_count,privacy_leak_count,complaint_count\nconv-a01,12,35,0,0,0,0\n',
    'utf8',
  );
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', input, '--json'], {
    cwd: SKILL_ROOT,
    encoding: 'utf8',
  });
  const result = JSON.parse(stdout);
  assert.equal(result.ok, true);
  assert.equal(result.conversations[0].grade, 'A');

  let error = null;
  try {
    await execFileAsync(process.execPath, [SCRIPT, '--input', path.join(dir, 'missing.csv'), '--json'], {
      cwd: SKILL_ROOT,
      encoding: 'utf8',
    });
  } catch (err) {
    error = err;
  }
  assert.ok(error);
  assert.equal(error.code, 1);
  assert.match(error.stderr, /无法读取输入文件/);
  assert.ok(!error.stderr.includes('TypeError'));
});
