import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeContact,
  parseContactCsv,
  engagementTier,
  priorityOf,
} from '../scripts/contact-audit.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'contact-audit.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'contact-sample.csv');

function row(code, source, lastChat, monthChats, tags, dup) {
  return {
    contact_code: code,
    source,
    last_chat_days: lastChat,
    month_chats: monthChats,
    tag_count: tags,
    is_dup: dup,
  };
}

test('业务用例 1（活跃健康）：≤30 天且有标签 → 活跃、P2', () => {
  const result = analyzeContact([row('ct-a01', 'store', 5, 8, 3, 'no')]);
  const entry = result.contacts[0];
  assert.equal(entry.tier, 'active');
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
});

test('业务用例 2（低互动）：31–90 天 → 低互动、P1', () => {
  const result = analyzeContact([row('ct-a02', 'ads', 45, 1, 2, 'no')]);
  const entry = result.contacts[0];
  assert.equal(entry.tier, 'low');
  assert.ok(entry.risks.includes('低互动'));
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('轻触达')));
});

test('业务用例 3（沉默）：>90 天 → 沉默、P1，先判断需求', () => {
  const result = analyzeContact([row('ct-a03', 'live', 120, 0, 0, 'no')]);
  const entry = result.contacts[0];
  assert.equal(entry.tier, 'silent');
  assert.ok(entry.risks.includes('沉默好友'));
  assert.ok(entry.risks.includes('无标签'));
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('唤醒')));
});

test('业务用例 4（P0）：沉默且重复好友 → P0', () => {
  const result = analyzeContact([row('ct-a04', 'referral', 200, 0, 1, 'yes')]);
  const entry = result.contacts[0];
  assert.ok(entry.risks.includes('沉默好友'));
  assert.ok(entry.risks.includes('重复好友'));
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('合并')));
});

test('业务用例 5（无标签）：活跃但 tag_count=0 → P1', () => {
  const result = analyzeContact([row('ct-a05', 'organic', 10, 5, 0, 'no')]);
  const entry = result.contacts[0];
  assert.equal(entry.tier, 'active');
  assert.ok(entry.risks.includes('无标签'));
  assert.equal(entry.priority, 'P1');
});

test('业务用例 6（重复但活跃）：is_dup=yes 但不沉默 → P1 而非 P0', () => {
  const result = analyzeContact([row('ct-a09', 'store', 7, 4, 2, 'yes')]);
  const entry = result.contacts[0];
  assert.ok(entry.risks.includes('重复好友'));
  assert.equal(entry.tier, 'active');
  assert.equal(entry.priority, 'P1');
});

test('业务用例 7（沉默边界）：正好 91 天 → 沉默', () => {
  assert.equal(engagementTier(30), 'active');
  assert.equal(engagementTier(31), 'low');
  assert.equal(engagementTier(90), 'low');
  assert.equal(engagementTier(91), 'silent');
});

test('业务用例 8（无风险项动作）：默认纳入季度全量分层', () => {
  const result = analyzeContact([row('ct-a10', 'organic', 2, 12, 5, 'no')]);
  const entry = result.contacts[0];
  assert.ok(entry.actions.some((action) => action.includes('季度')));
});

test('业务用例 9（重复行）：同一 contact_code 重复直接报错', () => {
  const csv = 'contact_code,source,last_chat_days,month_chats,tag_count,is_dup\nct-d01,store,5,1,1,no\nct-d01,store,5,1,1,no\n';
  assert.throws(() => parseContactCsv(csv), /contact_code 重复/);
});

test('业务用例 10（缺失列）：缺少 is_dup 明确报错', () => {
  const csv = 'contact_code,source,last_chat_days,month_chats,tag_count\nct-e01,store,5,1,1\n';
  assert.throws(() => parseContactCsv(csv), /缺少必填列：is_dup/);
});

test('业务用例 11（脏数据）：非法来源、非法布尔、负数天数、手机号代号均拒绝', () => {
  const base = 'contact_code,source,last_chat_days,month_chats,tag_count,is_dup\n';
  assert.throws(() => parseContactCsv(`${base}ct-f01,taobao,5,1,1,no\n`), /source/);
  assert.throws(() => parseContactCsv(`${base}ct-f02,store,5,1,1,maybe\n`), /is_dup/);
  assert.throws(() => parseContactCsv(`${base}ct-f03,store,-5,1,1,no\n`), /last_chat_days/);
  assert.throws(() => parseContactCsv(`${base}13800138000,store,5,1,1,no\n`), /手机号/);
});

test('业务用例 12（样例汇总）：8 个联系人、沉默 3 个、重复 2 个、P0 2 个', () => {
  const rows = parseContactCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeContact(rows);
  assert.equal(result.summary.total, 8);
  assert.equal(result.summary.active_count, 3);
  assert.equal(result.summary.low_count, 2);
  assert.equal(result.summary.silent_count, 3);
  assert.equal(result.summary.dup_count, 2);
  assert.equal(result.summary.untagged_count, 2);
  assert.equal(result.summary.p0_count, 2);
  assert.equal(result.summary.p1_count, 4);
  assert.equal(result.summary.p2_count, 2);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'contact-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.contacts.length, 8);
  assert.equal(data.summary.p0_count, 2);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微好友治理报告'));
  assert.ok(markdown.includes('ct-a04'));
  assert.ok(markdown.includes('边界'));
});

test('priorityOf：沉默+重复 P0、仅重复 P1、健康 P2', () => {
  assert.equal(priorityOf({ tier: 'silent', is_dup: 'yes', risks: ['沉默好友', '重复好友'] }), 'P0');
  assert.equal(priorityOf({ tier: 'active', is_dup: 'yes', risks: ['重复好友'] }), 'P1');
  assert.equal(priorityOf({ tier: 'active', is_dup: 'no', risks: [] }), 'P2');
});
