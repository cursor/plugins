import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeLeads,
  parseLeadCsv,
  priorityOf,
} from '../scripts/lead-audit.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'lead-audit.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'lead-sample.csv');

function row(code, leads, contacted, fast, qualified, material) {
  return { batch_code: code, leads, contacted, within_5min: fast, qualified, material_check: material };
}

test('业务用例 1（素材不合规）：material_check=fail → P0 当天下架', () => {
  const result = analyzeLeads([row('ad-b01', 150, 120, 96, 18, 'fail')]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['素材不合规']);
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('下架')));
});

test('业务用例 2（触达边界）：触达率 60% 不算不足；59% 算', () => {
  const at = analyzeLeads([row('ad-b02', 100, 60, 50, 10, 'pass')]);
  const atEntry = at.items[0];
  assert.deepEqual(atEntry.risks, []);
  const under = analyzeLeads([row('ad-b03', 100, 59, 50, 10, 'pass')]);
  assert.ok(under.items[0].risks.includes('触达不足'));
});

test('业务用例 3（首响边界）：首响率 80% 不算偏慢；66.7% 算', () => {
  const at = analyzeLeads([row('ad-b04', 100, 90, 72, 12, 'pass')]);
  assert.deepEqual(at.items[0].risks, []);
  const slow = analyzeLeads([row('ad-b05', 100, 90, 60, 12, 'pass')]);
  assert.deepEqual(slow.items[0].risks, ['首响偏慢']);
});

test('业务用例 4（转化边界）：有效率 10% 不算偏低；5% 算', () => {
  const at = analyzeLeads([row('ad-b06', 100, 90, 80, 9, 'pass')]);
  assert.deepEqual(at.items[0].risks, []);
  const low = analyzeLeads([row('ad-b07', 100, 90, 80, 4, 'pass')]);
  assert.deepEqual(low.items[0].risks, ['转化偏低']);
});

test('业务用例 5（素材待查）：pending → P2 且当天审查', () => {
  const result = analyzeLeads([row('ad-b08', 250, 250, 230, 30, 'pending')]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
  assert.ok(entry.actions.some((action) => action.includes('素材审查')));
});

test('业务用例 6（漏斗一致性）：触达超线索、首响超触达、有效超触达均报错', () => {
  const base = 'batch_code,leads,contacted,within_5min,qualified,material_check\n';
  assert.throws(() => parseLeadCsv(`${base}ad-c01,100,120,50,5,pass\n`), /contacted 不能大于 leads/);
  assert.throws(() => parseLeadCsv(`${base}ad-c02,100,90,95,5,pass\n`), /within_5min 不能大于 contacted/);
  assert.throws(() => parseLeadCsv(`${base}ad-c03,100,90,50,95,pass\n`), /qualified 不能大于 contacted/);
});

test('业务用例 7（优先级口径）：素材不合规 P0、漏斗风险 P1、达标 P2', () => {
  assert.equal(priorityOf(row('ad-b09', 100, 60, 50, 5, 'fail')), 'P0');
  assert.equal(priorityOf(row('ad-b10', 100, 59, 50, 10, 'pass')), 'P1');
  assert.equal(priorityOf(row('ad-b11', 100, 60, 50, 10, 'pass')), 'P2');
});

test('业务用例 8（重复批次）：同一 batch_code 重复直接报错', () => {
  const csv = 'batch_code,leads,contacted,within_5min,qualified,material_check\nad-d01,100,80,70,10,pass\nad-d01,100,80,70,10,pass\n';
  assert.throws(() => parseLeadCsv(csv), /batch_code 重复/);
});

test('业务用例 9（缺失列）：缺少 material_check 明确报错', () => {
  const csv = 'batch_code,leads,contacted,within_5min,qualified\nad-e01,100,80,70,10\n';
  assert.throws(() => parseLeadCsv(csv), /缺少必填列：material_check/);
});

test('业务用例 10（脏数据）：非法素材状态、负数、手机号代号均拒绝', () => {
  const base = 'batch_code,leads,contacted,within_5min,qualified,material_check\n';
  assert.throws(() => parseLeadCsv(`${base}ad-f01,100,80,70,10,review\n`), /material_check/);
  assert.throws(() => parseLeadCsv(`${base}ad-f02,-5,80,70,10,pass\n`), /leads/);
  assert.throws(() => parseLeadCsv(`${base}13800138000,100,80,70,10,pass\n`), /手机号/);
});

test('业务用例 11（样例汇总）：8 批次、线索 1380、触达率 72.5%、首响率 81.8%、有效率 11.8%、P0 1/P1 4/P2 3', () => {
  const rows = parseLeadCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeLeads(rows);
  const s = result.summary;
  assert.equal(s.total, 8);
  assert.equal(s.leads_total, 1380);
  assert.equal(s.contacted_total, 1000);
  assert.equal(s.within_5min_total, 818);
  assert.equal(s.qualified_total, 118);
  assert.equal(s.contact_rate, 72.5);
  assert.equal(s.fast_rate, 81.8);
  assert.equal(s.qualify_rate, 11.8);
  assert.equal(s.contact_gap_count, 3);
  assert.equal(s.fast_gap_count, 2);
  assert.equal(s.qualify_gap_count, 2);
  assert.equal(s.material_fail_count, 1);
  assert.equal(s.material_pending_count, 1);
  assert.equal(s.p0_count, 1);
  assert.equal(s.p1_count, 4);
  assert.equal(s.p2_count, 3);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lead-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 1);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微广告线索承接与素材合规报告'));
  assert.ok(markdown.includes('ad-a04'));
  assert.ok(markdown.includes('边界'));
});
