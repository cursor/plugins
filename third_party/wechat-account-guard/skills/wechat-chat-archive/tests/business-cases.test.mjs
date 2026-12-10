import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeArchive,
  parseArchiveCsv,
  backupGrade,
  drillGrade,
} from '../scripts/archive-plan.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'archive-plan.mjs');
const SAMPLE = path.join(SKILL_ROOT, 'assets', 'archive-sample.csv');

function row(code, osName, lastBackup, sizeGb, keyChats, drillDays) {
  return {
    device_code: code,
    os: osName,
    last_backup_days: lastBackup,
    chat_size_gb: sizeGb,
    key_chats: keyChats,
    drill_days: drillDays,
  };
}

test('业务用例 1（健康设备）：备份 ≤7 天且演练 ≤90 天 → P2', () => {
  const result = analyzeArchive([row('dev-a01', 'ios', 3, 20, 5, 30)]);
  const entry = result.devices[0];
  assert.equal(entry.backup, 'good');
  assert.equal(entry.drill, 'ok');
  assert.deepEqual(entry.risks, []);
  assert.equal(entry.priority, 'P2');
});

test('业务用例 2（备份滞后）：8–30 天 → 备份滞后、P1', () => {
  const result = analyzeArchive([row('dev-a02', 'android', 10, 8, 3, 60)]);
  const entry = result.devices[0];
  assert.equal(entry.backup, 'stale');
  assert.ok(entry.risks.includes('备份滞后'));
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('备份')));
});

test('业务用例 3（备份超期）：>30 天 → 备份超期、P0', () => {
  const result = analyzeArchive([row('dev-a03', 'windows', 45, 30, 12, 200)]);
  const entry = result.devices[0];
  assert.equal(entry.backup, 'overdue');
  assert.equal(entry.priority, 'P0');
  assert.ok(entry.actions.some((action) => action.includes('完整备份')));
});

test('业务用例 4（大容量边界）：正好 64GB → 大容量、P1', () => {
  const result = analyzeArchive([row('dev-a04', 'mac', 1, 64, 4, 10)]);
  const entry = result.devices[0];
  assert.ok(entry.risks.includes('大容量'));
  assert.equal(entry.priority, 'P1');
});

test('业务用例 5（未标记关键会话）：key_chats=0 → P1，需整理清单', () => {
  const result = analyzeArchive([row('dev-a05', 'ios', 20, 15, 0, 100)]);
  const entry = result.devices[0];
  assert.ok(entry.risks.includes('未标记关键会话'));
  assert.equal(entry.priority, 'P1');
  assert.ok(entry.actions.some((action) => action.includes('关键会话')));
});

test('业务用例 6（演练超期但有关键会话）：>180 天且 key_chats>0 → P0', () => {
  const result = analyzeArchive([row('dev-b02', 'ios', 5, 6, 2, 3650)]);
  const entry = result.devices[0];
  assert.equal(entry.drill, 'overdue');
  assert.ok(entry.risks.includes('演练超期'));
  assert.equal(entry.priority, 'P0');
});

test('业务用例 7（演练超期但无关键会话）：>180 天且 key_chats=0 → P1', () => {
  const result = analyzeArchive([row('dev-b04', 'android', 3, 2, 0, 300)]);
  const entry = result.devices[0];
  assert.ok(entry.risks.includes('演练超期'));
  assert.ok(entry.risks.includes('未标记关键会话'));
  assert.equal(entry.priority, 'P1');
});

test('业务用例 8（演练到期）：91–180 天 → 演练到期、P1', () => {
  const result = analyzeArchive([row('dev-b03', 'windows', 15, 5, 10, 150)]);
  const entry = result.devices[0];
  assert.equal(entry.drill, 'due');
  assert.ok(entry.risks.includes('演练到期'));
  assert.equal(entry.priority, 'P1');
});

test('业务用例 9（重复设备）：同一 device_code 重复直接报错', () => {
  const csv = 'device_code,os,last_backup_days,chat_size_gb,key_chats,drill_days\ndev-d01,ios,3,2,1,10\ndev-d01,ios,3,2,1,10\n';
  assert.throws(() => parseArchiveCsv(csv), /device_code 重复/);
});

test('业务用例 10（缺失列）：缺少 drill_days 明确报错', () => {
  const csv = 'device_code,os,last_backup_days,chat_size_gb,key_chats\ndev-e01,ios,3,2,1\n';
  assert.throws(() => parseArchiveCsv(csv), /缺少必填列：drill_days/);
});

test('业务用例 11（脏数据）：负数天数、非法系统、IMEI 代号、两位小数容量均拒绝', () => {
  const base = 'device_code,os,last_backup_days,chat_size_gb,key_chats,drill_days\n';
  assert.throws(() => parseArchiveCsv(`${base}dev-f01,ios,-3,2,1,10\n`), /last_backup_days/);
  assert.throws(() => parseArchiveCsv(`${base}dev-f02,harmony,3,2,1,10\n`), /os/);
  assert.throws(() => parseArchiveCsv(`${base}861234567890123,ios,3,2,1,10\n`), /手机号|IMEI/);
  assert.throws(() => parseArchiveCsv(`${base}dev-f03,ios,3,2.55,1,10\n`), /一位小数/);
});

test('业务用例 12（样例汇总）：8 台设备、备份超期 2 台、演练超期 3 台、P0 3 台', () => {
  const rows = parseArchiveCsv(fs.readFileSync(SAMPLE, 'utf8'));
  const result = analyzeArchive(rows);
  assert.equal(result.summary.total, 8);
  assert.equal(result.summary.backup_good, 3);
  assert.equal(result.summary.backup_stale, 3);
  assert.equal(result.summary.backup_overdue, 2);
  assert.equal(result.summary.drill_ok, 3);
  assert.equal(result.summary.drill_due, 2);
  assert.equal(result.summary.drill_overdue, 3);
  assert.equal(result.summary.key_chats_total, 44);
  assert.equal(result.summary.large_count, 1);
  assert.equal(result.summary.nokey_count, 1);
  assert.equal(result.summary.p0_count, 3);
  assert.equal(result.summary.p1_count, 4);
  assert.equal(result.summary.p2_count, 1);
});

test('CLI：--json 输出完整结构，--out 写入中文报告', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-'));
  const out = path.join(tmp, 'report.md');
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', SAMPLE, '--json', '--out', out]);
  const data = JSON.parse(stdout);
  assert.equal(data.ok, true);
  assert.equal(data.devices.length, 8);
  assert.equal(data.summary.p0_count, 3);
  const markdown = fs.readFileSync(out, 'utf8');
  assert.ok(markdown.includes('个微聊天记录备份健康报告'));
  assert.ok(markdown.includes('dev-b02'));
  assert.ok(markdown.includes('边界'));
});

test('backupGrade / drillGrade：边界天数分级正确', () => {
  assert.equal(backupGrade(7), 'good');
  assert.equal(backupGrade(8), 'stale');
  assert.equal(backupGrade(30), 'stale');
  assert.equal(backupGrade(31), 'overdue');
  assert.equal(drillGrade(90), 'ok');
  assert.equal(drillGrade(91), 'due');
  assert.equal(drillGrade(180), 'due');
  assert.equal(drillGrade(181), 'overdue');
});
