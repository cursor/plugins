import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeCustomers,
  parseCustomerCsv,
  scoreF,
  scoreM,
  scoreR,
  segmentOf,
} from '../scripts/customer-profile.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'customer-profile.mjs');

function row(code, lastPurchase, orders, amount, lastInteract, tags) {
  return {
    contact_code: code,
    last_purchase_days: lastPurchase,
    order_count: orders,
    avg_order_amount: amount,
    last_interact_days: lastInteract,
    tag_count: tags,
  };
}

test('业务用例 1（重要价值）：近期买、频次高、客单高 → P0', () => {
  const result = analyzeCustomers([row('cust-a01', 12, 12, 1280, 3, 4)]);
  const entry = result.customers[0];
  assert.equal(entry.segment, '重要价值');
  assert.equal(entry.priority, 'P0');
  assert.deepEqual(entry.rfm, { r: 4, f: 4, m: 4 });
});

test('业务用例 2（新客待转化）：没有订单 → P1，不受互动天数影响', () => {
  const result = analyzeCustomers([row('cust-e05', 999, 0, 0, 2, 1)]);
  const entry = result.customers[0];
  assert.equal(entry.segment, '新客待转化');
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.suggestions.some((item) => item.includes('首标签')));
});

test('业务用例 3（流失预警）：高价值但 150 天没买 → P0', () => {
  const result = analyzeCustomers([row('cust-d04', 150, 6, 680, 130, 2)]);
  const entry = result.customers[0];
  assert.equal(entry.segment, '流失预警');
  assert.equal(entry.priority, 'P0');
  assert.match(entry.action, /流失原因/);
});

test('业务用例 4（重要保持）：近期一般、频次高、客单高 → P0', () => {
  const result = analyzeCustomers([row('cust-b02', 80, 6, 1280, 10, 3)]);
  const entry = result.customers[0];
  assert.equal(entry.segment, '重要保持');
  assert.equal(entry.priority, 'P0');
});

test('业务用例 5（沉默客户）：低频、低客单、长期无互动 → P2', () => {
  const result = analyzeCustomers([row('cust-s01', 150, 1, 100, 130, 1)]);
  const entry = result.customers[0];
  assert.equal(entry.segment, '沉默客户');
  assert.equal(entry.priority, 'P2');
});

test('业务用例 6（边界）：R/F/M 阈值取分正确', () => {
  assert.equal(scoreR(30, 1), 4);
  assert.equal(scoreR(31, 1), 3);
  assert.equal(scoreR(60, 1), 3);
  assert.equal(scoreR(61, 1), 2);
  assert.equal(scoreR(120, 1), 2);
  assert.equal(scoreR(121, 1), 1);
  assert.equal(scoreF(10), 4);
  assert.equal(scoreF(5), 3);
  assert.equal(scoreF(2), 2);
  assert.equal(scoreF(1), 1);
  assert.equal(scoreM(1000, 1), 4);
  assert.equal(scoreM(500, 1), 3);
  assert.equal(scoreM(200, 1), 2);
  assert.equal(scoreM(199, 1), 1);
});

test('业务用例 7（边界）：未购客户 R/F/M 均为 1', () => {
  const entry = row('cust-n01', 0, 0, 0, 0, 0);
  assert.equal(scoreR(entry.last_purchase_days, entry.order_count), 1);
  assert.equal(segmentOf(entry), '新客待转化');
});

test('业务用例 8（信息缺失）：CSV 缺列 → 抛出可读错误', () => {
  assert.throws(
    () => parseCustomerCsv('contact_code,order_count\ncust-a01,10\n'),
    /缺少必填列/,
  );
});

test('业务用例 9（脏数据与代号）：负数字段与手机号代号被拒绝', () => {
  assert.throws(
    () => parseCustomerCsv('contact_code,last_purchase_days,order_count,avg_order_amount,last_interact_days,tag_count\ncust-a01,-1,10,500,2,3\n'),
    /last_purchase_days 不是非负整数/,
  );
  assert.throws(
    () => parseCustomerCsv('contact_code,last_purchase_days,order_count,avg_order_amount,last_interact_days,tag_count\n13800138000,10,10,500,2,3\n'),
    /禁止使用手机号/,
  );
});

test('业务用例 10（汇总）：分层和优先级计数正确', () => {
  const result = analyzeCustomers([
    row('cust-a01', 12, 12, 1280, 3, 4),
    row('cust-e05', 999, 0, 0, 2, 1),
    row('cust-d04', 150, 6, 680, 130, 2),
  ]);
  assert.equal(result.summary.by_priority.P0, 2);
  assert.equal(result.summary.by_priority.P1, 1);
  assert.equal(result.summary.by_segment['重要价值'], 1);
  assert.equal(result.summary.by_segment['新客待转化'], 1);
  assert.equal(result.summary.by_segment['流失预警'], 1);
});

test('CLI：正常输入输出 JSON；找不到文件时退出 1 且无堆栈', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'customer-cli-'));
  const input = path.join(dir, 'data.csv');
  fs.writeFileSync(
    input,
    'contact_code,last_purchase_days,order_count,avg_order_amount,last_interact_days,tag_count\ncust-a01,12,12,1280,3,4\n',
    'utf8',
  );
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', input, '--json'], {
    cwd: SKILL_ROOT,
    encoding: 'utf8',
  });
  const result = JSON.parse(stdout);
  assert.equal(result.ok, true);
  assert.equal(result.customers[0].segment, '重要价值');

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
