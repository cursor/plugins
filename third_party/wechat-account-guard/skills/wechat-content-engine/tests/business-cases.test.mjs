import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeTopics,
  parseTopicCsv,
  priorityOf,
} from '../scripts/topic-planner.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'topic-planner.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'topic-sample.csv');

function row(code, pillar, used, views, interactions, deals) {
  return { topic_code: code, pillar, used, views, interactions, deals };
}

test('业务用例 1（零互动 P0）：已发布曝光 800 互动 0 → P0', () => {
  const result = analyzeTopics([row('tp-b01', 'product', 'yes', 800, 0, 3)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['零互动']);
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('当天复盘')));
});

test('业务用例 2（零互动边界）：曝光正好 500 且互动 0 → P0；499 → 低互动率', () => {
  const edge = analyzeTopics([row('tp-b02', 'engage', 'yes', 500, 0, 0)]);
  assert.deepEqual(edge.items[0].risks, ['零互动']);
  const under = analyzeTopics([row('tp-b03', 'engage', 'yes', 499, 0, 0)]);
  assert.deepEqual(under.items[0].risks, ['低互动率']);
  assert.equal(under.items[0].priority, 'P1');
});

test('业务用例 3（低互动率边界）：互动率正好 1% 不算；低于算', () => {
  const edge = analyzeTopics([row('tp-b04', 'case', 'yes', 100, 1, 0)]);
  assert.deepEqual(edge.items[0].risks, []);
  assert.equal(edge.items[0].priority, 'P2');
  const miss = analyzeTopics([row('tp-b05', 'case', 'yes', 200, 1, 0)]);
  assert.deepEqual(miss.items[0].risks, ['低互动率']);
});

test('业务用例 4（小曝光豁免）：曝光 <100 不算低互动率', () => {
  const result = analyzeTopics([row('tp-b06', 'persona', 'yes', 80, 0, 0)]);
  assert.deepEqual(result.items[0].risks, []);
  assert.equal(result.items[0].priority, 'P2');
});

test('业务用例 5（积压未用）：used=no → P1 积压', () => {
  const result = analyzeTopics([row('tp-b07', 'persona', 'no', 0, 0, 0)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['积压未用']);
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('重新评估')));
});

test('业务用例 6（健康选题）：互动率 ≥1% 无风险 P2', () => {
  const result = analyzeTopics([row('tp-a01', 'persona', 'yes', 1200, 45, 6)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
  assert.equal(entry.interaction_rate, 3.8);
});

test('业务用例 7（优先级口径）：零互动 P0、其余风险 P1、健康 P2', () => {
  assert.equal(priorityOf(row('tp-b08', 'product', 'yes', 600, 0, 0)), 'P0');
  assert.equal(priorityOf(row('tp-b09', 'product', 'yes', 600, 4, 1)), 'P1');
  assert.equal(priorityOf(row('tp-b10', 'product', 'yes', 600, 10, 1)), 'P2');
});

test('业务用例 8（数据一致性）：互动大于曝光直接报错', () => {
  const csv = 'topic_code,pillar,used,views,interactions,deals\ntp-c01,persona,yes,100,200,0\n';
  assert.throws(() => parseTopicCsv(csv), /interactions 不能大于 views/);
});

test('业务用例 9（重复选题）：同一 topic_code 重复直接报错', () => {
  const csv = 'topic_code,pillar,used,views,interactions,deals\ntp-d01,persona,yes,100,5,0\ntp-d01,persona,yes,100,5,0\n';
  assert.throws(() => parseTopicCsv(csv), /topic_code 重复/);
});

test('业务用例 10（缺失列）：缺少 pillar 明确报错', () => {
  const csv = 'topic_code,used,views,interactions,deals\ntp-e01,yes,100,5,0\n';
  assert.throws(() => parseTopicCsv(csv), /缺少必填列：pillar/);
});

test('业务用例 11（脏数据）：非法支柱、非法状态、负数、手机号代号均拒绝', () => {
  const base = 'topic_code,pillar,used,views,interactions,deals\n';
  assert.throws(() => parseTopicCsv(`${base}tp-f01,news,yes,100,5,0\n`), /pillar/);
  assert.throws(() => parseTopicCsv(`${base}tp-f02,persona,maybe,100,5,0\n`), /used/);
  assert.throws(() => parseTopicCsv(`${base}tp-f03,persona,yes,-5,5,0\n`), /views/);
  assert.throws(() => parseTopicCsv(`${base}13800138000,persona,yes,100,5,0\n`), /手机号/);
});

test('业务用例 12（样例汇总）：8 选题、曝光 3650、整体互动率 1.6%、P0 2/P1 4/P2 2', () => {
  const rows = parseTopicCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeTopics(rows);
  const s = result.summary;
  assert.equal(s.total, 8);
  assert.equal(s.used_count, 6);
  assert.equal(s.backlog_count, 2);
  assert.equal(s.views_total, 3650);
  assert.equal(s.interactions_total, 58);
  assert.equal(s.deals_total, 14);
  assert.equal(s.overall_interaction_rate, 1.6);
  assert.equal(s.zero_interaction_count, 2);
  assert.equal(s.low_rate_count, 2);
  assert.equal(s.backlog_topic_count, 2);
  assert.equal(s.p0_count, 2);
  assert.equal(s.p1_count, 4);
  assert.equal(s.p2_count, 2);
  assert.equal(s.by_pillar.persona.count, 2);
  assert.equal(s.by_pillar.product.count, 2);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'topic-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 2);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微选题库与内容归因报告'));
  assert.ok(markdown.includes('tp-a02'));
  assert.ok(markdown.includes('边界'));
});
