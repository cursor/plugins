import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeReplyPlan,
  aiFitOf,
  parseReplyCsv,
  priorityOf,
  scoreOf,
} from '../scripts/reply-plan.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'reply-plan.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'chat-sample.csv');

function row(code, intent, waiting, inbound, aiAssisted, templateUsed, unresolved) {
  return {
    conversation_code: code,
    intent,
    waiting_minutes: waiting,
    inbound_count: inbound,
    ai_assisted: aiAssisted,
    template_used: templateUsed,
    unresolved_rounds: unresolved,
  };
}

test('优先级 1：分数 70/50/30 分别进入 P0/P1/P2，低于 30 为 P3', () => {
  assert.equal(scoreOf(row('c', 'product', 5, 2, 0, 0, 0)), 16);
  assert.equal(priorityOf({ intent: 'product', score: 70 }), 'P0');
  assert.equal(priorityOf({ intent: 'product', score: 69 }), 'P1');
  assert.equal(priorityOf({ intent: 'product', score: 50 }), 'P1');
  assert.equal(priorityOf({ intent: 'product', score: 49 }), 'P2');
  assert.equal(priorityOf({ intent: 'product', score: 30 }), 'P2');
  assert.equal(priorityOf({ intent: 'product', score: 29 }), 'P3');
});

test('优先级 2：投诉会话无论分数高低，最低 P1', () => {
  const entry = row('conv-c01', 'complaint', 1, 1, 0, 0, 0);
  const score = scoreOf(entry);
  assert.equal(score, 40);
  assert.equal(priorityOf({ intent: entry.intent, score }), 'P1');
});

test('优先级 3：退款会话即使低分也必须人工且最低 P1', () => {
  const result = analyzeReplyPlan([row('conv-c02', 'refund', 0, 1, 0, 0, 0)]);
  const entry = result.sessions[0];
  assert.equal(entry.score, 35);
  assert.equal(entry.priority, 'P1');
  assert.equal(entry.ai_fit, 'human');
  assert.equal(entry.sla_minutes, 30);
});

test('AI 分工 1：投诉与退款始终必须人工', () => {
  assert.equal(aiFitOf({ intent: 'complaint', ai_assisted: 0, unresolved_rounds: 0, template_used: 1 }), 'human');
  assert.equal(aiFitOf({ intent: 'refund', ai_assisted: 1, unresolved_rounds: 0, template_used: 1 }), 'human');
});

test('AI 分工 2：产品咨询可起草，售后只给要点', () => {
  assert.equal(aiFitOf({ intent: 'product', ai_assisted: 0, unresolved_rounds: 0, template_used: 0 }), 'draft');
  assert.equal(aiFitOf({ intent: 'after_sales', ai_assisted: 0, unresolved_rounds: 0, template_used: 1 }), 'assist');
});

test('AI 分工 3：价格无模板时转人工要点，不直接起草价格', () => {
  assert.equal(aiFitOf({ intent: 'price', ai_assisted: 0, unresolved_rounds: 0, template_used: 0 }), 'assist');
  assert.equal(aiFitOf({ intent: 'price', ai_assisted: 0, unresolved_rounds: 0, template_used: 1 }), 'draft');
});

test('AI 分工 4：AI 草稿连续 2 轮未解决 → 切换人工要点', () => {
  const result = analyzeReplyPlan([row('conv-c03', 'product', 10, 4, 1, 0, 2)]);
  const entry = result.sessions[0];
  assert.equal(entry.ai_fit, 'assist');
  assert.ok(entry.risks.includes('草稿未收敛'));
  assert.ok(entry.actions.some((action) => action.includes('切换人工')));
});

test('风险标记：超时、投诉、退款、价格口径分别触发', () => {
  const result = analyzeReplyPlan([
    row('conv-d01', 'complaint', 130, 2, 0, 0, 1),
    row('conv-d02', 'refund', 5, 2, 0, 0, 0),
    row('conv-d03', 'price', 5, 2, 0, 0, 0),
  ]);
  assert.ok(result.sessions[0].risks.includes('投诉会话'));
  assert.ok(result.sessions[0].risks.includes('响应超时'));
  assert.ok(result.sessions[1].risks.includes('退款承诺'));
  assert.ok(result.sessions[2].risks.includes('价格口径'));
});

test('缺失列：少 template_used 明确报错', () => {
  const csv = 'conversation_code,intent,waiting_minutes,inbound_count,ai_assisted,unresolved_rounds\nconv-e01,product,5,2,0,0\n';
  assert.throws(() => parseReplyCsv(csv), /缺少必填列：template_used/);
});

test('脏数据：非法意图、负数等待、布尔越界、手机号代号均拒绝', () => {
  const base = 'conversation_code,intent,waiting_minutes,inbound_count,ai_assisted,template_used,unresolved_rounds\n';
  assert.throws(() => parseReplyCsv(`${base}conv-f01,unknown,5,2,0,0,0\n`), /intent/);
  assert.throws(() => parseReplyCsv(`${base}conv-f02,product,-1,2,0,0,0\n`), /waiting_minutes/);
  assert.throws(() => parseReplyCsv(`${base}conv-f03,product,5,2,2,0,0\n`), /ai_assisted/);
  assert.throws(() => parseReplyCsv(`${base}13800138000,product,5,2,0,0,0\n`), /手机号/);
});

test('汇总：9 个会话的优先级、AI 分工、平均等待与超时数', () => {
  const rows = parseReplyCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeReplyPlan(rows);
  assert.equal(result.summary.total, 9);
  assert.equal(result.summary.p0_count, 2);
  assert.equal(result.summary.p1_count, 4);
  assert.equal(result.summary.p2_count, 2);
  assert.equal(result.summary.p3_count, 1);
  assert.equal(result.summary.human_count, 3);
  assert.equal(result.summary.assist_count, 5);
  assert.equal(result.summary.draft_count, 1);
  assert.equal(result.summary.ai_assisted_count, 2);
  assert.equal(result.summary.avg_waiting, 67.2);
  assert.equal(result.summary.overdue_count, 3);
});

test('CLI：--json 输出完整结构，--out 写入中文计划', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'reply-plan-'));
  const out = path.join(tmp, 'plan.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.sessions.length, 9);
  assert.equal(data.summary.p0_count, 2);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微会话提效与回复计划'));
  assert.ok(markdown.includes('conv-a04'));
  assert.ok(markdown.includes('人工确认点'));
  assert.ok(markdown.includes('边界'));
});
