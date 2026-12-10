import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeLibrary,
  parseLibraryCsv,
  heatGrade,
  freshnessGrade,
} from '../scripts/library-index.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'library-index.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'library-sample.csv');

function row(code, type, lastUsed, uses, labeled, owner) {
  return {
    item_code: code,
    type,
    last_used_days: lastUsed,
    use_count: uses,
    has_label: labeled,
    owner,
  };
}

test('业务用例 1（高频在用）：≥10 次且 ≤30 天 → 高频、P2', () => {
  const result = analyzeLibrary([row('lib-a01', 'script', 5, 25, 'yes', 'xiaoshoua')]);
  const entry = result.items[0];
  assert.equal(entry.heat, 'high');
  assert.equal(entry.freshness, 'fresh');
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
});

test('业务用例 2（未打标）：冷置且无标签 → P1，需补标签', () => {
  const result = analyzeLibrary([row('lib-a02', 'image', 40, 8, 'no', 'dianzhang')]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['未打标']);
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('标签')));
});

test('业务用例 3（P0）：过期且仍被引用 → P0', () => {
  const result = analyzeLibrary([row('lib-a03', 'faq', 120, 12, 'yes', 'dianzhang')]);
  const entry = result.items[0];
  assert.ok(entry.risks.includes('素材过期'));
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('下架')));
});

test('业务用例 4（零复用）：使用 0 次 → 零复用、P1', () => {
  const result = analyzeLibrary([row('lib-a04', 'doc', 10, 0, 'yes', 'yunying')]);
  const entry = result.items[0];
  assert.equal(entry.heat, 'unused');
  assert.ok(entry.risks.includes('零复用'));
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('零复用')));
});

test('业务用例 5（过期但零复用）：>90 天且 0 次 → P1 而非 P0', () => {
  const result = analyzeLibrary([row('lib-a07', 'faq', 200, 0, 'no', 'yunying')]);
  const entry = result.items[0];
  assert.ok(entry.risks.includes('素材过期'));
  assert.ok(entry.risks.includes('零复用'));
  assert.equal(entry.priority, 'P1');
});

test('业务用例 6（冷置有标签）：31–90 天 → 仅冷置不计风险', () => {
  const result = analyzeLibrary([row('lib-a06', 'image', 60, 3, 'yes', 'yunying')]);
  const entry = result.items[0];
  assert.equal(entry.freshness, 'cold');
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
});

test('业务用例 7（分级边界）：热度与新鲜度阈值正确', () => {
  assert.equal(heatGrade(0), 'unused');
  assert.equal(heatGrade(1), 'normal');
  assert.equal(heatGrade(9), 'normal');
  assert.equal(heatGrade(10), 'high');
  assert.equal(freshnessGrade(30), 'fresh');
  assert.equal(freshnessGrade(31), 'cold');
  assert.equal(freshnessGrade(90), 'cold');
  assert.equal(freshnessGrade(91), 'expired');
});

test('业务用例 8（无风险动作）：默认纳入每月热度盘点', () => {
  const result = analyzeLibrary([row('lib-a08', 'doc', 3, 15, 'yes', 'dianzhang')]);
  const entry = result.items[0];
  assert.ok(entry.actions.some((action) => action.includes('盘点')));
});

test('业务用例 9（重复行）：同一 item_code 重复直接报错', () => {
  const csv = 'item_code,type,last_used_days,use_count,has_label,owner\nlib-d01,script,5,1,yes,owner01\nlib-d01,script,5,1,yes,owner01\n';
  assert.throws(() => parseLibraryCsv(csv), /item_code 重复/);
});

test('业务用例 10（缺失列）：缺少 owner 明确报错', () => {
  const csv = 'item_code,type,last_used_days,use_count,has_label\nlib-e01,script,5,1,yes\n';
  assert.throws(() => parseLibraryCsv(csv), /缺少必填列：owner/);
});

test('业务用例 11（脏数据）：非法类型、非法布尔、负数天数、手机号代号均拒绝', () => {
  const base = 'item_code,type,last_used_days,use_count,has_label,owner\n';
  assert.throws(() => parseLibraryCsv(`${base}lib-f01,video,5,1,yes,owner01\n`), /type/);
  assert.throws(() => parseLibraryCsv(`${base}lib-f02,script,5,1,maybe,owner01\n`), /has_label/);
  assert.throws(() => parseLibraryCsv(`${base}lib-f03,script,-5,1,yes,owner01\n`), /last_used_days/);
  assert.throws(() => parseLibraryCsv(`${base}13800138000,script,5,1,yes,owner01\n`), /手机号/);
});

test('业务用例 12（样例汇总）：8 条素材、过期 2 条、零复用 2 条、P0 1 条', () => {
  const rows = parseLibraryCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeLibrary(rows);
  assert.equal(result.summary.total, 8);
  assert.equal(result.summary.fresh_count, 4);
  assert.equal(result.summary.cold_count, 2);
  assert.equal(result.summary.expired_count, 2);
  assert.equal(result.summary.high_count, 3);
  assert.equal(result.summary.normal_count, 3);
  assert.equal(result.summary.unused_count, 2);
  assert.equal(result.summary.unlabeled_count, 3);
  assert.equal(result.summary.p0_count, 1);
  assert.equal(result.summary.p1_count, 4);
  assert.equal(result.summary.p2_count, 3);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'library-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 1);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微素材库体检报告'));
  assert.ok(markdown.includes('lib-a03'));
  assert.ok(markdown.includes('边界'));
});
