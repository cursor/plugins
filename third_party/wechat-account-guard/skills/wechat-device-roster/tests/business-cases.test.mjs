import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeDevices,
  parseDeviceCsv,
  parseDeviceJson,
  priorityOf,
  levelOf,
} from '../scripts/device-audit.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'device-audit.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'device-sample.csv');

function row(code, owner, loginDays, shared, checkDays) {
  return {
    device_code: code,
    owner_code: owner,
    active_days_since_login: loginDays,
    shared,
    security_check_days: checkDays,
  };
}

test('业务用例 1（P0）：共用且检查超期 → P0 高风险，当天处置', () => {
  const result = analyzeDevices([row('dv-b01', 'a01', 5, 'yes', 120)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['共用设备', '安全检查超期']);
  assert.equal(entry.priority, 'P0');
  assert.equal(entry.level, '高风险');
  assert.ok(entry.actions.some((action) => action.includes('当天处置')));
});

test('业务用例 2（P0 边界）：共用 + 检查正好 90 天 → P1；91 天 → P0', () => {
  assert.equal(priorityOf(row('dv-b02', 'a01', 2, 'yes', 90)), 'P1');
  assert.equal(priorityOf(row('dv-b03', 'a01', 2, 'yes', 91)), 'P0');
});

test('业务用例 3（长期未登录边界）：31 天触发；30 天不触发', () => {
  const hit = analyzeDevices([row('dv-b04', 'a02', 31, 'no', 30)]);
  assert.deepEqual(hit.items[0].risks, ['长期未登录']);
  assert.equal(hit.items[0].priority, 'P1');
  const clean = analyzeDevices([row('dv-b05', 'a02', 30, 'no', 30)]);
  assert.deepEqual(clean.items[0].risks, []);
  assert.equal(clean.items[0].priority, 'P2');
});

test('业务用例 4（安全分级映射）：P0 高风险 / P1 待关注 / P2 安全', () => {
  assert.equal(levelOf('P0'), '高风险');
  assert.equal(levelOf('P1'), '待关注');
  assert.equal(levelOf('P2'), '安全');
});

test('业务用例 5（将到期口径）：检查 61–90 天计将到期，不计超期', () => {
  const result = analyzeDevices([row('dv-b06', 'a03', 3, 'no', 85)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
  assert.equal(result.summary.due_soon_count, 1);
});

test('业务用例 6（多风险）：长期未登录 + 超期但非共用 → P1', () => {
  const result = analyzeDevices([row('dv-a05', 'a02', 100, 'no', 200)]);
  const entry = result.items[0];
  assert.deepEqual(entry.risks, ['长期未登录', '安全检查超期']);
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('官方下线')));
});

test('业务用例 7（优先级口径）：P0 仅限共用+超期，其他风险一律 P1', () => {
  assert.equal(priorityOf(row('dv-b07', 'a01', 2, 'yes', 60)), 'P1');
  assert.equal(priorityOf(row('dv-b08', 'a01', 45, 'no', 200)), 'P1');
  assert.equal(priorityOf(row('dv-b09', 'a01', 2, 'no', 10)), 'P2');
});

test('业务用例 8（重复设备）：同一 device_code 重复直接报错', () => {
  const csv = 'device_code,owner_code,active_days_since_login,shared,security_check_days\ndv-c01,a01,2,no,30\ndv-c01,a02,2,no,30\n';
  assert.throws(() => parseDeviceCsv(csv), /device_code 重复/);
});

test('业务用例 9（缺失列）：缺少 shared 明确报错', () => {
  const csv = 'device_code,owner_code,active_days_since_login,security_check_days\ndv-d01,a01,2,30\n';
  assert.throws(() => parseDeviceCsv(csv), /缺少必填列：shared/);
});

test('业务用例 10（脏数据）：非法共用值、负数天数、手机号代号均拒绝', () => {
  const base = 'device_code,owner_code,active_days_since_login,shared,security_check_days\n';
  assert.throws(() => parseDeviceCsv(`${base}dv-e01,a01,2,maybe,30\n`), /shared/);
  assert.throws(() => parseDeviceCsv(`${base}dv-e02,a01,-5,no,30\n`), /active_days_since_login/);
  assert.throws(() => parseDeviceCsv(`${base}13800138000,a01,2,no,30\n`), /手机号/);
  assert.throws(() => parseDeviceCsv(`${base}dv-e03,13800138000,2,no,30\n`), /手机号/);
});

test('业务用例 11（JSON 输入）：数组解析与错误提示一致', () => {
  const json = JSON.stringify([row('dv-f01', 'a01', 5, 'yes', 120)]);
  const rows = parseDeviceJson(json);
  assert.equal(rows.length, 1);
  assert.throws(() => parseDeviceJson('not json'), /不是合法 JSON/);
  assert.throws(() => parseDeviceJson('[]'), /非空数组/);
});

test('业务用例 12（样例汇总）：8 台设备、长期未登录 3 / 共用 2 / 超期 3、P0 1/P1 4/P2 3', () => {
  const rows = parseDeviceCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeDevices(rows);
  assert.equal(result.summary.total, 8);
  assert.equal(result.summary.long_inactive_count, 3);
  assert.equal(result.summary.shared_count, 2);
  assert.equal(result.summary.overdue_check_count, 3);
  assert.equal(result.summary.due_soon_count, 1);
  assert.equal(result.summary.p0_count, 1);
  assert.equal(result.summary.p1_count, 4);
  assert.equal(result.summary.p2_count, 3);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'device-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.items.length, 8);
  assert.equal(data.summary.p0_count, 1);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微设备台账与登录安全分级报告'));
  assert.ok(markdown.includes('dv-a03'));
  assert.ok(markdown.includes('边界'));
});
