import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeAppeals,
  gradeOf,
  parseAppealCsv,
  renderMarkdown,
} from '../scripts/account-appeal.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'account-appeal.mjs');

function row(accountCode, symptom, days, appeals, evidence, leak) {
  return {
    account_code: accountCode,
    symptom,
    days_limited: days,
    appeal_count: appeals,
    evidence_count: evidence,
    password_leak: leak,
  };
}

test('业务用例 1（A 级）：刚出现、无申诉、无泄露 → A，建议安全中心自查', () => {
  const result = analyzeAppeals([row('store-a01', 'login_limited', 0, 0, 3, 0)]);
  const entry = result.accounts[0];
  assert.equal(entry.grade, 'A');
  assert.match(entry.channel, /微信安全中心/);
  assert.ok(entry.actions.some((action) => action.includes('固定常用设备')));
});

test('业务用例 2（B 级）：受限 2 天 → B，建议安全中心 + 官方客服', () => {
  const result = analyzeAppeals([row('store-b02', 'friend_limited', 2, 1, 4, 0)]);
  const entry = result.accounts[0];
  assert.equal(entry.grade, 'B');
  assert.match(entry.channel, /官方客服/);
  assert.ok(entry.actions.some((action) => action.includes('暂停加人')));
});

test('业务用例 3（C 级）：受限 4 天 → C，建议补充材料', () => {
  const result = analyzeAppeals([row('sales-c03', 'message_limited', 4, 1, 5, 0)]);
  const entry = result.accounts[0];
  assert.equal(entry.grade, 'C');
  assert.match(entry.channel, /材料补充/);
  assert.ok(entry.actions.some((action) => action.includes('暂停群发')));
});

test('业务用例 4（D 级）：支付受限 → D，材料含支付凭证', () => {
  const result = analyzeAppeals([row('pay-d04', 'payment_limited', 1, 0, 2, 0)]);
  const entry = result.accounts[0];
  assert.equal(entry.grade, 'D');
  assert.ok(entry.materials.some((item) => item.includes('支付')));
  assert.ok(entry.actions.some((action) => action.includes('支付官方入口')));
});

test('业务用例 5（D 级）：怀疑密码泄露 → D，动作含改密与清理设备', () => {
  const result = analyzeAppeals([row('leak-e05', 'login_limited', 0, 0, 1, 1)]);
  const entry = result.accounts[0];
  assert.equal(entry.grade, 'D');
  assert.ok(entry.materials.some((item) => item.includes('安全整改')));
  assert.ok(entry.actions.some((action) => action.includes('修改密码')));
});

test('业务用例 6（边界）：3 天/7 天、2 次/3 次申诉的取级正确', () => {
  assert.equal(gradeOf(row('a01', 'login_limited', 3, 0, 1, 0)), 'C');
  assert.equal(gradeOf(row('a02', 'login_limited', 7, 0, 1, 0)), 'D');
  assert.equal(gradeOf(row('a03', 'login_limited', 0, 2, 1, 0)), 'C');
  assert.equal(gradeOf(row('a04', 'login_limited', 0, 3, 1, 0)), 'D');
  assert.equal(gradeOf(row('a05', 'unknown', 1, 0, 0, 0)), 'B');
});

test('业务用例 7（信息缺失）：CSV 缺列 → 抛出可读错误', () => {
  assert.throws(
    () => parseAppealCsv('account_code,symptom\nstore-a01,login_limited\n'),
    /缺少必填列/,
  );
});

test('业务用例 8（脏数据）：未知症状 → 报行号与合法值', () => {
  assert.throws(
    () => parseAppealCsv('account_code,symptom,days_limited,appeal_count,evidence_count,password_leak\nstore-a01,banned,0,0,1,0\n'),
    /第 2 行 symptom 不合法/,
  );
});

test('业务用例 9（账号代号）：手机号/QQ 号 → 拒绝', () => {
  assert.throws(
    () => parseAppealCsv('account_code,symptom,days_limited,appeal_count,evidence_count,password_leak\n13800138000,login_limited,0,0,1,0\n'),
    /禁止使用手机号/,
  );
});

test('业务用例 10（多账号）：汇总计数正确，Markdown 含 A/B/C/D', () => {
  const result = analyzeAppeals([
    row('store-a01', 'login_limited', 0, 0, 3, 0),
    row('store-b02', 'friend_limited', 2, 1, 4, 0),
    row('sales-c03', 'message_limited', 4, 2, 5, 0),
    row('pay-d04', 'payment_limited', 8, 3, 6, 0),
  ]);
  assert.deepEqual(result.summary, { A: 1, B: 1, C: 1, D: 1 });
  const markdown = renderMarkdown(result);
  assert.match(markdown, /分级汇总：A 1 · B 1 · C 1 · D 1/);
  assert.match(markdown, /边界：只提供官方申诉/);
});

test('CLI：正常输入输出 JSON；找不到文件时退出 1 且无堆栈', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'appeal-cli-'));
  const input = path.join(dir, 'data.csv');
  fs.writeFileSync(
    input,
    'account_code,symptom,days_limited,appeal_count,evidence_count,password_leak\nstore-a01,login_limited,0,0,3,0\n',
    'utf8',
  );
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', input, '--json'], {
    cwd: SKILL_ROOT,
    encoding: 'utf8',
  });
  const result = JSON.parse(stdout);
  assert.equal(result.ok, true);
  assert.equal(result.accounts[0].grade, 'A');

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
