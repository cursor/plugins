import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeChannels,
  parseChannelCsv,
  priorityOf,
} from '../scripts/channel-attribution.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'channel-attribution.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'channel-sample.csv');

function row(code, visits, adds, firstReplies, deals, spendYuan) {
  return { channel_code: code, visits, adds, first_replies: firstReplies, deals, spend_yuan: spendYuan };
}

test('业务用例 1（大流量零加微）：访问 200 加微 0 → P0，当天查入口', () => {
  const result = analyzeChannels([row('om-b01', 200, 0, 0, 0, 1500)]);
  const entry = result.items[0];
  assert.ok(entry.risks.includes('加微率低'));
  assert.ok(entry.risks.includes('高成本'));
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('当天')));
});

test('业务用例 2（P0 边界）：访问正好 100 加微 0 → P0；99 → P1', () => {
  assert.equal(priorityOf(row('om-b02', 100, 0, 0, 0, 0)), 'P0');
  assert.equal(priorityOf(row('om-b03', 99, 0, 0, 0, 0)), 'P1');
});

test('业务用例 3（四率阈值边界）：恰好在阈值上不算风险', () => {
  const entry = row('om-b04', 1000, 100, 80, 20, 10000);
  const result = analyzeChannels([entry]);
  assert.deepEqual(result.items[0].risks, []);
  assert.equal(result.items[0].priority, 'P2');
  assert.equal(result.items[0].add_rate, 10);
  assert.equal(result.items[0].reply_rate, 80);
  assert.equal(result.items[0].deal_rate, 20);
  assert.equal(result.items[0].cost_per_add, 100);
});

test('业务用例 4（高成本）：单人成本 100.01 元 → 高成本 P1', () => {
  const result = analyzeChannels([row('om-b05', 1000, 100, 80, 20, 10001)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['高成本']);
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('暂停放量')));
});

test('业务用例 5（零访问渠道）：全 0 无风险 → P2', () => {
  const result = analyzeChannels([row('om-b06', 0, 0, 0, 0, 0)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
  assert.equal(entry.add_rate, null);
  assert.equal(entry.reply_rate, null);
});

test('业务用例 6（多风险渠道）：四率全差标 4 个风险', () => {
  const result = analyzeChannels([row('om-a02', 1200, 60, 40, 8, 7200)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['加微率低', '首响率低', '成交率低', '高成本']);
  assert.equal(entry.priority, 'P1');
});

test('业务用例 7（漏斗一致性）：加微>访问、首响>加微、成交>加微均拒绝', () => {
  const base = 'channel_code,visits,adds,first_replies,deals,spend_yuan\n';
  assert.throws(() => parseChannelCsv(`${base}om-b07,100,120,0,0,0\n`), /adds 不能大于 visits/);
  assert.throws(() => parseChannelCsv(`${base}om-b08,100,50,60,0,0\n`), /first_replies 不能大于 adds/);
  assert.throws(() => parseChannelCsv(`${base}om-b09,100,50,40,55,0\n`), /deals 不能大于 adds/);
});

test('业务用例 8（汇总口径）：整体四率按总量计算', () => {
  const result = analyzeChannels([row('om-c01', 100, 10, 8, 2, 500), row('om-c02', 100, 30, 24, 6, 1000)]);
  assert.equal(result.summary.total_adds, 40);
  assert.equal(result.summary.overall_add_rate, 20);
  assert.equal(result.summary.overall_deal_rate, 20);
  assert.equal(result.summary.overall_cost_per_add, 37.5);
});

test('业务用例 9（重复渠道）：同一 channel_code 重复直接报错', () => {
  const csv = 'channel_code,visits,adds,first_replies,deals,spend_yuan\nom-d01,100,10,8,2,500\nom-d01,100,10,8,2,500\n';
  assert.throws(() => parseChannelCsv(csv), /channel_code 重复/);
});

test('业务用例 10（缺失列）：缺少 spend_yuan 明确报错', () => {
  const csv = 'channel_code,visits,adds,first_replies,deals\nom-e01,100,10,8,2\n';
  assert.throws(() => parseChannelCsv(csv), /缺少必填列：spend_yuan/);
});

test('业务用例 11（脏数据）：负数、非整数、坏金额、手机号代号均拒绝', () => {
  const base = 'channel_code,visits,adds,first_replies,deals,spend_yuan\n';
  assert.throws(() => parseChannelCsv(`${base}om-f01,-100,10,8,2,500\n`), /visits/);
  assert.throws(() => parseChannelCsv(`${base}om-f02,100,10.5,8,2,500\n`), /adds/);
  assert.throws(() => parseChannelCsv(`${base}om-f03,100,10,8,2,abc\n`), /spend_yuan/);
  assert.throws(() => parseChannelCsv(`${base}13800138000,100,10,8,2,500\n`), /手机号/);
});

test('业务用例 12（样例汇总）：8 渠道、整体加微率 9.1%、P0 1/P1 3/P2 4', () => {
  const rows = parseChannelCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeChannels(rows);
  assert.equal(result.summary.channel_count, 8);
  assert.equal(result.summary.total_visits, 2830);
  assert.equal(result.summary.total_adds, 258);
  assert.equal(result.summary.total_first_replies, 205);
  assert.equal(result.summary.total_deals, 51);
  assert.equal(result.summary.total_spend, 14400);
  assert.equal(result.summary.overall_add_rate, 9.1);
  assert.equal(result.summary.overall_deal_rate, 19.8);
  assert.equal(result.summary.overall_cost_per_add, 55.81);
  assert.equal(result.summary.low_add_rate_count, 3);
  assert.equal(result.summary.low_reply_count, 3);
  assert.equal(result.summary.low_deal_count, 3);
  assert.equal(result.summary.high_cost_count, 2);
  assert.equal(result.summary.p0_count, 1);
  assert.equal(result.summary.p1_count, 3);
  assert.equal(result.summary.p2_count, 4);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'omnichannel-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 1);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微渠道归因与效果诊断报告'));
  assert.ok(markdown.includes('om-a06'));
  assert.ok(markdown.includes('边界'));
});
