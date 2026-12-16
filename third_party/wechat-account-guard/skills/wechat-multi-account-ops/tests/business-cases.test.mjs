import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzePool,
  diagnoseAccount,
  parsePoolCsv,
  scoreDimensions,
} from '../scripts/pool-health.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'pool-health.mjs');

function account(overrides = {}) {
  return {
    account_id: 'wx01',
    online_hours: 24,
    unread: 10,
    friends_added_7d: 50,
    warnings_7d: 0,
    last_login_hours: 1,
    ...overrides,
  };
}

test('业务用例 1（A 级）：在线满、无积压、无预警 → 100 分 A 级可接量', () => {
  const result = diagnoseAccount(account());
  assert.equal(result.score, 100);
  assert.equal(result.grade, 'A');
  assert.equal(result.load_advice.includes('可承接新流量'), true);
  assert.deepEqual(result.flags, []);
});

test('业务用例 2（预警）：3 次预警 → 预警分 0、触发 warning_high 并要求复盘', () => {
  const result = diagnoseAccount(account({ warnings_7d: 3 }));
  assert.equal(result.dims.warnings, 0);
  assert.ok(result.flags.includes('warning_high'));
  assert.ok(result.suggestions.some((item) => item.includes('复盘')));
});

test('业务用例 3（积压）：未读 150 → 积压分 0、提示清积压、flag backlog_heavy', () => {
  const result = diagnoseAccount(account({ unread: 150 }));
  assert.equal(result.dims.backlog, 0);
  assert.ok(result.flags.includes('backlog_heavy'));
  assert.ok(result.suggestions.some((item) => item.includes('积压')));
});

test('业务用例 4（离线）：30 小时未登录 → 强制 D 级、暂停接量', () => {
  const result = diagnoseAccount(account({ last_login_hours: 30 }));
  assert.equal(result.grade, 'D');
  assert.ok(result.flags.includes('offline_24h'));
  assert.equal(result.load_advice, '暂停承接新流量，先处置');
});

test('业务用例 5（边界）：未读/加人分档取值精确', () => {
  assert.deepEqual(
    scoreDimensions(account({ unread: 20, friends_added_7d: 100 })),
    { online: 30, backlog: 25, adds: 20, warnings: 25 },
  );
  assert.deepEqual(
    scoreDimensions(account({ unread: 50, friends_added_7d: 200 })),
    { online: 30, backlog: 15, adds: 12, warnings: 25 },
  );
  assert.deepEqual(
    scoreDimensions(account({ unread: 100, friends_added_7d: 300 })),
    { online: 30, backlog: 8, adds: 6, warnings: 25 },
  );
  assert.deepEqual(
    scoreDimensions(account({ unread: 101, friends_added_7d: 301 })),
    { online: 30, backlog: 0, adds: 0, warnings: 25 },
  );
});

test('业务用例 6（未知/缺失）：account_id 用微信号或手机号 → 拒绝并提示脱敏', () => {
  assert.throws(
    () => parsePoolCsv('account_id,online_hours,unread,friends_added_7d,warnings_7d,last_login_hours\n13800000000,24,10,50,0,1\n'),
    /account_id 不合法/,
  );
});

test('业务用例 7（脏数据）：缺列 → 可读错误', () => {
  assert.throws(
    () => parsePoolCsv('account_id,online_hours\nwx01,24\n'),
    /缺少必填列/,
  );
});

test('业务用例 8（号池汇总）：分级计数、平均分与总未读正确', () => {
  const result = analyzePool([
    account({ account_id: 'wx01' }),
    account({ account_id: 'wx02', unread: 150, warnings_7d: 3 }),
    account({ account_id: 'wx03', last_login_hours: 30 }),
  ]);
  assert.equal(result.summary.total, 3);
  assert.equal(result.summary.counts.A, 1);
  assert.equal(result.summary.counts.D, 2);
  assert.equal(result.summary.total_unread, 170);
  assert.ok(result.actions[0].includes('D 级'));
});

test('CLI：正常输入输出 JSON；缺失文件退出 1 且无堆栈', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pool-cli-'));
  const input = path.join(dir, 'pool.csv');
  fs.writeFileSync(
    input,
    'account_id,online_hours,unread,friends_added_7d,warnings_7d,last_login_hours\nwx01,24,10,50,0,1\nwx02,12,80,220,1,2\n',
    'utf8',
  );
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', input, '--json'], {
    cwd: SKILL_ROOT,
    encoding: 'utf8',
  });
  const result = JSON.parse(stdout);
  assert.equal(result.ok, true);
  assert.equal(result.accounts.length, 2);

  let error = null;
  try {
    await execFileAsync(process.execPath, [SCRIPT, '--input', path.join(dir, 'none.csv'), '--json'], {
      cwd: SKILL_ROOT,
      encoding: 'utf8',
    });
  } catch (err) {
    error = err;
  }
  assert.ok(error);
  assert.equal(error.code, 1);
  assert.match(error.stderr, /无法读取输入文件/);
  assert.ok(!error.stderr.includes('TypeError'));
});
