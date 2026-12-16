import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  buildPlan,
  parseAccounts,
  parseAudienceCsv,
} from '../scripts/broadcast-plan.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'broadcast-plan.mjs');

const HEADER = 'contact_id,tag,last_contact_days,subscribed\n';

function csv(rows) {
  return HEADER + rows.map((row) => row.join(',')).join('\n') + '\n';
}

test('业务用例 1（正常分批）：6 人 2 号 2 天 cap 2 → 每天每号 2 人', () => {
  const rows = parseAudienceCsv(csv([
    ['c1', '新客', 1, 1],
    ['c2', '新客', 2, 1],
    ['c3', '老客', 3, 1],
    ['c4', '老客', 4, 1],
    ['c5', '会员', 5, 1],
    ['c6', '会员', 6, 1],
  ]));
  const plan = buildPlan({ rows, accounts: ['wx01', 'wx02'], days: 2, cap: 2 });
  assert.equal(plan.totals.scheduled, 6);
  assert.equal(plan.totals.unscheduled, 0);
  assert.equal(plan.schedule.length, 3);
  assert.deepEqual(plan.schedule[0].contacts.map((c) => c.contact_id), ['c1', 'c2']);
  assert.deepEqual(plan.schedule[2].contacts.map((c) => c.contact_id), ['c5', 'c6']);
});

test('业务用例 2（退订与去重）：退订永久排除，重复 contact_id 记入 duplicates', () => {
  const rows = parseAudienceCsv(csv([
    ['c1', '新客', 1, 1],
    ['c2', '新客', 2, 0],
    ['c1', '新客', 1, 1],
    ['c3', '老客', 3, '否'],
  ]));
  const plan = buildPlan({ rows, accounts: ['wx01'], days: 1, cap: 10 });
  assert.deepEqual(plan.excluded.map((entry) => entry.contact_id), ['c2', 'c3']);
  assert.deepEqual(plan.duplicates, ['c1']);
  assert.equal(plan.totals.scheduled, 1);
});

test('业务用例 3（容量溢出）：8 人 1 号 1 天 cap 3 → 只排 3 人并警告', () => {
  const rows = parseAudienceCsv(csv(
    Array.from({ length: 8 }, (_, i) => [`c${i + 1}`, '活动', i + 1, 1]),
  ));
  const plan = buildPlan({ rows, accounts: ['wx01'], days: 1, cap: 3 });
  assert.equal(plan.totals.scheduled, 3);
  assert.equal(plan.totals.unscheduled, 5);
  assert.equal(plan.unscheduled.length, 5);
  assert.ok(plan.warnings.some((warning) => warning.includes('容量不足')));
});

test('业务用例 4（频控校验）：cap 超上限、days 越界 → 拒绝', () => {
  const rows = parseAudienceCsv(csv([['c1', '新客', 1, 1]]));
  assert.throws(
    () => buildPlan({ rows, accounts: ['wx01'], days: 3, cap: 500 }),
    /--cap 必须是 1–200 的整数/,
  );
  assert.throws(
    () => buildPlan({ rows, accounts: ['wx01'], days: 30, cap: 100 }),
    /--days 必须是 1–14 的整数/,
  );
  assert.throws(
    () => buildPlan({ rows, accounts: ['wx01'], days: 3, cap: 100, repeat: 3 }),
    /--repeat 必须是 1–2 的整数/,
  );
});

test('业务用例 5（二次触达）：repeat=2 → 同人两次间隔 ≥2 天', () => {
  const rows = parseAudienceCsv(csv([
    ['c1', '会员', 1, 1],
    ['c2', '会员', 2, 1],
  ]));
  const plan = buildPlan({ rows, accounts: ['wx01'], days: 3, cap: 2, repeat: 2 });
  assert.equal(plan.totals.scheduled, 2);
  assert.equal(plan.totals.follow_up, 2);
  assert.equal(plan.follow_ups.length, 1);
  assert.equal(plan.follow_ups[0].day, 3);
  assert.deepEqual(plan.follow_ups[0].contacts, ['c1', 'c2']);
});

test('业务用例 6（脏数据）：缺列 / 手机号当 contact_id → 可读错误', () => {
  assert.throws(
    () => parseAudienceCsv('contact_id,last_contact_days\nc1,1\n'),
    /缺少必填列/,
  );
  assert.throws(
    () => parseAudienceCsv('contact_id,tag,last_contact_days,subscribed\n13800000000,新客,1,1\n'),
    /contact_id 不合法/,
  );
});

test('账号解析：非法代号拒绝，去重保序', () => {
  assert.deepEqual(parseAccounts('wx01, wx02,wx01'), ['wx01', 'wx02']);
  assert.throws(() => parseAccounts('13800000000'), /账号代号不合法/);
});

test('CLI：正常输出 JSON；缺少 --accounts 退出 1 且无堆栈', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'broadcast-cli-'));
  const input = path.join(dir, 'audience.csv');
  fs.writeFileSync(
    input,
    'contact_id,tag,last_contact_days,subscribed\nc1,新客,1,1\nc2,老客,2,0\nc3,会员,3,1\n',
    'utf8',
  );
  const { stdout } = await execFileAsync(
    process.execPath,
    [SCRIPT, '--input', input, '--accounts', 'wx01,wx02', '--days', '1', '--cap', '10', '--json'],
    { cwd: SKILL_ROOT, encoding: 'utf8' },
  );
  const plan = JSON.parse(stdout);
  assert.equal(plan.ok, true);
  assert.equal(plan.totals.scheduled, 2);
  assert.equal(plan.totals.excluded, 1);

  let error = null;
  try {
    await execFileAsync(process.execPath, [SCRIPT, '--input', input, '--json'], {
      cwd: SKILL_ROOT,
      encoding: 'utf8',
    });
  } catch (err) {
    error = err;
  }
  assert.ok(error);
  assert.equal(error.code, 1);
  assert.match(error.stderr, /缺少 --accounts/);
  assert.ok(!error.stderr.includes('TypeError'));
});
