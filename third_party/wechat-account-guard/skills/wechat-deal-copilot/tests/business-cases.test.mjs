import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeDeals,
  parseDealCsv,
  priorityOf,
} from '../scripts/deal-tracker.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'deal-tracker.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'order-sample.csv');

function row(code, stage, quoteYuan, paidYuan, delayDays) {
  return { order_code: code, stage, quote_yuan: quoteYuan, paid_yuan: paidYuan, delay_days: delayDays };
}

test('业务用例 1（售后争议）：dispute → P0，当天响应', () => {
  const result = analyzeDeals([row('dl-b01', 'dispute', 1500, 1500, 2)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['售后争议']);
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('当天响应')));
});

test('业务用例 2（收款未齐边界）：实收等于报价不算；少一分算', () => {
  const full = analyzeDeals([row('dl-b02', 'paid', 5000, 5000, 10)]);
  assert.deepEqual(full.items[0].risks, []);
  const short = analyzeDeals([row('dl-b03', 'paid', 5000, 4999.99, 10)]);
  assert.deepEqual(short.items[0].risks, ['收款未齐']);
});

test('业务用例 3（停滞边界）：14 天不算；15 天算长期停滞', () => {
  const ok = analyzeDeals([row('dl-b04', 'closed', 2000, 2000, 14)]);
  assert.deepEqual(ok.items[0].risks, []);
  assert.equal(ok.items[0].priority, 'P2');
  const stalled = analyzeDeals([row('dl-b05', 'closed', 2000, 2000, 15)]);
  assert.deepEqual(stalled.items[0].risks, ['长期停滞']);
  assert.equal(stalled.items[0].priority, 'P1');
});

test('业务用例 4（报价未清）：quote 阶段叠加收款未齐风险', () => {
  const result = analyzeDeals([row('dl-b06', 'quote', 3000, 0, 3)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['报价未清', '收款未齐']);
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('报价有效期')));
});

test('业务用例 5（多风险）：quote + 停滞 + 部分预付 → 3 风险 P1', () => {
  const result = analyzeDeals([row('dl-b07', 'quote', 800, 200, 20)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['报价未清', '收款未齐', '长期停滞']);
  assert.equal(entry.priority, 'P1');
});

test('业务用例 6（优先级口径）：争议优先，其他按风险', () => {
  assert.equal(priorityOf(row('dl-b08', 'dispute', 500, 0, 30)), 'P0');
  assert.equal(priorityOf(row('dl-b09', 'paid', 500, 400, 2)), 'P1');
  assert.equal(priorityOf(row('dl-b10', 'closed', 500, 500, 5)), 'P2');
});

test('业务用例 11（金额一致性）：实收大于报价直接报错', () => {
  const csv = 'order_code,stage,quote_yuan,paid_yuan,delay_days\ndl-c01,paid,500,600,2\n';
  assert.throws(() => parseDealCsv(csv), /paid_yuan 不能大于 quote_yuan/);
});

test('业务用例 12（重复订单）：同一 order_code 重复直接报错', () => {
  const csv = 'order_code,stage,quote_yuan,paid_yuan,delay_days\ndl-d01,paid,500,500,2\ndl-d01,paid,500,500,2\n';
  assert.throws(() => parseDealCsv(csv), /order_code 重复/);
});

test('业务用例 13（缺失列）：缺少 delay_days 明确报错', () => {
  const csv = 'order_code,stage,quote_yuan,paid_yuan\ndl-e01,paid,500,500\n';
  assert.throws(() => parseDealCsv(csv), /缺少必填列：delay_days/);
});

test('业务用例 14（脏数据）：非法阶段、负数天数、坏金额、手机号代号均拒绝', () => {
  const base = 'order_code,stage,quote_yuan,paid_yuan,delay_days\n';
  assert.throws(() => parseDealCsv(`${base}dl-f01,refunding,500,500,2\n`), /stage/);
  assert.throws(() => parseDealCsv(`${base}dl-f02,paid,500,500,-3\n`), /delay_days/);
  assert.throws(() => parseDealCsv(`${base}dl-f03,paid,abc,500,2\n`), /quote_yuan/);
  assert.throws(() => parseDealCsv(`${base}13800138000,paid,500,500,2\n`), /手机号/);
});

test('业务用例 15（样例汇总）：8 单、争议 1、未收 5500 元、P0 1/P1 5/P2 2', () => {
  const rows = parseDealCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeDeals(rows);
  assert.equal(result.summary.total, 8);
  assert.equal(result.summary.quote_count, 2);
  assert.equal(result.summary.paid_count, 3);
  assert.equal(result.summary.closed_count, 2);
  assert.equal(result.summary.dispute_count, 1);
  assert.equal(result.summary.quote_total, 29300);
  assert.equal(result.summary.paid_total, 23800);
  assert.equal(result.summary.outstanding_total, 5500);
  assert.equal(result.summary.stalled_count, 2);
  assert.equal(result.summary.p0_count, 1);
  assert.equal(result.summary.p1_count, 5);
  assert.equal(result.summary.p2_count, 2);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'deal-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 1);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微订单跟进与交易诊断报告'));
  assert.ok(markdown.includes('dl-a06'));
  assert.ok(markdown.includes('边界'));
});
