import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeReconcile,
  parseReconcileCsv,
  priorityOf,
  statusOf,
} from '../scripts/reconcile.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'reconcile.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'reconcile-sample.csv');

function row(code, channel, order, paid, refund, fee) {
  return {
    order_code: code,
    channel,
    order_amount: order,
    paid_amount: paid,
    refund_amount: refund,
    fee_amount: fee,
  };
}

test('业务用例 1（平账）：实收 = 订单应收 → matched、P2', () => {
  const result = analyzeReconcile([row('ord-a01', 'wechat', 19900, 19900, 0, 0)]);
  const entry = result.orders[0];
  assert.equal(entry.net_received, 19900);
  assert.equal(entry.diff, 0);
  assert.equal(entry.status, 'matched');
  assert.equal(entry.priority, 'P2');
  assert.deepEqual(entry.risks, []);
  assert.equal(result.summary.match_rate, 100);
});

test('业务用例 2（少收）：手续费未计入订单口径 → shortpaid、P1', () => {
  const result = analyzeReconcile([row('ord-a02', 'merchant_qr', 29900, 29900, 0, 150)]);
  const entry = result.orders[0];
  assert.equal(entry.net_received, 29750);
  assert.equal(entry.diff, -150);
  assert.equal(entry.status, 'shortpaid');
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('补齐记录') || action.includes('向客户说明')));
});

test('业务用例 3（多收）：现金多收 10 元 → overpaid、P1', () => {
  const result = analyzeReconcile([row('ord-a03', 'cash', 15000, 16000, 0, 0)]);
  const entry = result.orders[0];
  assert.equal(entry.diff, 1000);
  assert.equal(entry.status, 'overpaid');
  assert.equal(entry.priority, 'P1');
});

test('业务用例 4（大额边界）：差异正好 100 元 → 大额差异、P0', () => {
  const result = analyzeReconcile([row('ord-a04', 'wechat', 50000, 50000, 10000, 0)]);
  const entry = result.orders[0];
  assert.equal(entry.diff, -10000);
  assert.ok(entry.risks.includes('大额差异'));
  assert.equal(entry.priority, 'P0');
});

test('业务用例 5（退款异常）：退款大于实收 → P0，冻结复核', () => {
  const result = analyzeReconcile([row('ord-b01', 'wechat', 8800, 5000, 6000, 0)]);
  const entry = result.orders[0];
  assert.equal(entry.status, 'shortpaid');
  assert.ok(entry.risks.includes('退款异常'));
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('冻结')));
});

test('业务用例 6（手续费异常）：手续费大于实收 → P0，核对费率', () => {
  const result = analyzeReconcile([row('ord-b02', 'wechat', 12000, 12000, 0, 13000)]);
  const entry = result.orders[0];
  assert.ok(entry.risks.includes('手续费异常'));
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('费率')));
});

test('业务用例 7（渠道待核）：other 渠道即使平账也不能直接视为正常', () => {
  const result = analyzeReconcile([row('ord-a06', 'other', 8000, 8000, 0, 0)]);
  const entry = result.orders[0];
  assert.equal(entry.status, 'matched');
  assert.ok(entry.risks.includes('渠道待核'));
  assert.equal(entry.priority, 'P1');
});

test('业务用例 8（一分钱差异）：也进入少收清单', () => {
  const result = analyzeReconcile([row('ord-c01', 'bank', 10000, 9999, 0, 0)]);
  const entry = result.orders[0];
  assert.equal(entry.diff, -1);
  assert.equal(entry.status, 'shortpaid');
  assert.equal(entry.priority, 'P1');
});

test('业务用例 9（重复订单）：同一 order_code 重复直接报错', () => {
  const csv = 'order_code,channel,order_amount,paid_amount,refund_amount,fee_amount\nord-d01,wechat,10.00,10.00,0,0\nord-d01,wechat,10.00,10.00,0,0\n';
  assert.throws(() => parseReconcileCsv(csv), /order_code 重复/);
});

test('业务用例 10（缺失列）：缺少 fee_amount 明确报错', () => {
  const csv = 'order_code,channel,order_amount,paid_amount,refund_amount\nord-e01,wechat,10.00,10.00,0\n';
  assert.throws(() => parseReconcileCsv(csv), /缺少必填列：fee_amount/);
});

test('业务用例 11（脏数据）：负数、三位小数、手机号代号、非法渠道均拒绝', () => {
  const base = 'order_code,channel,order_amount,paid_amount,refund_amount,fee_amount\n';
  assert.throws(() => parseReconcileCsv(`${base}ord-f01,wechat,-1.00,10.00,0,0\n`), /order_amount/);
  assert.throws(() => parseReconcileCsv(`${base}ord-f02,wechat,10.001,10.00,0,0\n`), /两位小数/);
  assert.throws(() => parseReconcileCsv(`${base}13800138000,wechat,10.00,10.00,0,0\n`), /手机号/);
  assert.throws(() => parseReconcileCsv(`${base}ord-f03,alipay,10.00,10.00,0,0\n`), /channel/);
});

test('业务用例 12（样例汇总）：9 笔订单、平账率 33.3%、差异 344.50 元、P0 3 笔', () => {
  const rows = parseReconcileCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeReconcile(rows);
  assert.equal(result.summary.total, 9);
  assert.equal(result.summary.matched_count, 3);
  assert.equal(result.summary.diff_count, 6);
  assert.equal(result.summary.overpaid_count, 1);
  assert.equal(result.summary.shortpaid_count, 5);
  assert.equal(result.summary.match_rate, 33.3);
  assert.equal(result.summary.diff_amount_total, 344.5);
  assert.equal(result.summary.high_risk_count, 3);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'reconcile-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.orders.length, 9);
  assert.equal(data.summary.high_risk_count, 3);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微收款对账报告'));
  assert.ok(markdown.includes('ord-b001'));
  assert.ok(markdown.includes('边界'));
});

test('statusOf：正负零分别对应多收/少收/平账', () => {
  assert.equal(statusOf(1), 'overpaid');
  assert.equal(statusOf(0), 'matched');
  assert.equal(statusOf(-1), 'shortpaid');
});

test('priorityOf：退款异常优先于大额差异', () => {
  const entry = { diff: -20000, risks: ['退款异常', '大额差异'] };
  assert.equal(priorityOf(entry), 'P0');
});
