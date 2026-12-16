import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  analyzeGroups,
  diagnoseGroup,
  parseGroupsCsv,
  scoreDimensions,
} from '../scripts/group-diagnose.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'group-diagnose.mjs');

function group(overrides = {}) {
  return {
    group_id: 'g01',
    members: 200,
    active_7d: 80,
    msgs_7d: 600,
    admin_msgs_7d: 120,
    ad_msgs_7d: 6,
    exits_7d: 1,
    ...overrides,
  };
}

test('业务用例 1（A 级）：活跃率高、密度够、管理员占比合理 → 100 分 A 级', () => {
  const result = diagnoseGroup(group());
  assert.equal(result.score, 100);
  assert.equal(result.grade, 'A');
  assert.deepEqual(result.flags, []);
});

test('业务用例 2（广告群）：广告占比 25% → 广告分 0、ad_heavy、要求清理广告', () => {
  const result = diagnoseGroup(group({ ad_msgs_7d: 150 }));
  assert.equal(result.metrics.ad_ratio, 25);
  assert.equal(result.metrics.scores.ad, 0);
  assert.ok(result.flags.includes('ad_heavy'));
  assert.ok(result.actions.some((action) => action.includes('广告')));
});

test('业务用例 3（管理员刷屏）：管理员占比 85% → admin_dominant、建议减少通知式刷屏', () => {
  const result = diagnoseGroup(group({ admin_msgs_7d: 510 }));
  assert.equal(result.metrics.admin_ratio, 85);
  assert.equal(result.metrics.scores.admin, 0);
  assert.ok(result.flags.includes('admin_dominant'));
  assert.ok(result.actions.some((action) => action.includes('单口相声')));
});

test('业务用例 4（死群）：活跃率 2%、人均消息 0.1 → silent、D 级、建议合并或解散', () => {
  const result = diagnoseGroup(group({ active_7d: 4, msgs_7d: 20, admin_msgs_7d: 8, ad_msgs_7d: 0 }));
  assert.equal(result.grade, 'D');
  assert.ok(result.flags.includes('silent'));
  assert.ok(result.actions.some((action) => action.includes('合并或解散')));
});

test('业务用例 5（退群率）：退群率 8% → 退群分 0、exit_high、建议降低打扰', () => {
  const result = diagnoseGroup(group({ exits_7d: 16 }));
  assert.equal(result.metrics.exit_rate, 8);
  assert.equal(result.metrics.scores.exit, 0);
  assert.ok(result.flags.includes('exit_high'));
  assert.ok(result.actions.some((action) => action.includes('退群率')));
});

test('业务用例 6（阈值边界）：各维度分档精确', () => {
  assert.equal(scoreDimensions(group({ active_7d: 60 })).scores.active, 30); // 30%
  assert.equal(scoreDimensions(group({ active_7d: 40 })).scores.active, 24); // 20%
  assert.equal(scoreDimensions(group({ active_7d: 20 })).scores.active, 15); // 10%
  assert.equal(scoreDimensions(group({ active_7d: 10 })).scores.active, 8); // 5%
  assert.equal(scoreDimensions(group({ msgs_7d: 400, admin_msgs_7d: 80 })).scores.msg, 25); // 2.0
  assert.equal(scoreDimensions(group({ msgs_7d: 200, admin_msgs_7d: 40 })).scores.msg, 20); // 1.0
  assert.equal(scoreDimensions(group({ msgs_7d: 100, admin_msgs_7d: 20 })).scores.msg, 12); // 0.5
  assert.equal(scoreDimensions(group({ msgs_7d: 40, admin_msgs_7d: 8 })).scores.msg, 6); // 0.2
  assert.equal(scoreDimensions(group({ ad_msgs_7d: 4 })).scores.ad, 15); // 2%
  assert.equal(scoreDimensions(group({ ad_msgs_7d: 30 })).scores.ad, 10); // 5%
  assert.equal(scoreDimensions(group({ ad_msgs_7d: 60 })).scores.ad, 4); // 10%
  assert.equal(scoreDimensions(group({ exits_7d: 2 })).scores.exit, 10); // 1%
  assert.equal(scoreDimensions(group({ exits_7d: 6 })).scores.exit, 6); // 3%
  assert.equal(scoreDimensions(group({ exits_7d: 10 })).scores.exit, 3); // 5%
});

test('业务用例 7（脏数据）：members=0、管理员消息超总量、缺列 → 可读错误', () => {
  assert.throws(
    () => parseGroupsCsv('group_id,members,active_7d,msgs_7d,admin_msgs_7d,ad_msgs_7d,exits_7d\ng01,0,0,0,0,0,0\n'),
    /members 必须是正整数/,
  );
  assert.throws(
    () => parseGroupsCsv('group_id,members,active_7d,msgs_7d,admin_msgs_7d,ad_msgs_7d,exits_7d\ng01,100,10,50,60,0,0\n'),
    /admin_msgs_7d 不能大于 msgs_7d/,
  );
  assert.throws(
    () => parseGroupsCsv('group_id,members\ng01,100\n'),
    /缺少必填列/,
  );
});

test('业务用例 8（群汇总）：分级计数、总人数、平均分与排序', () => {
  const result = analyzeGroups([
    group({ group_id: 'g01' }),
    group({ group_id: 'g02', active_7d: 4, msgs_7d: 20, admin_msgs_7d: 8, ad_msgs_7d: 0, exits_7d: 0 }),
    group({ group_id: 'g03', members: 100, active_7d: 30, msgs_7d: 150, admin_msgs_7d: 30, ad_msgs_7d: 3, exits_7d: 1 }),
  ]);
  assert.equal(result.summary.total, 3);
  assert.equal(result.summary.counts.A, 2);
  assert.equal(result.summary.counts.D, 1);
  assert.equal(result.summary.total_members, 500);
  assert.equal(result.groups[0].group_id, 'g01');
  assert.ok(result.actions.some((action) => action.includes('D 级群')));
});

test('CLI：正常输出 JSON；缺失文件退出 1 且无堆栈', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'group-cli-'));
  const input = path.join(dir, 'groups.csv');
  fs.writeFileSync(
    input,
    'group_id,members,active_7d,msgs_7d,admin_msgs_7d,ad_msgs_7d,exits_7d\ng01,200,80,600,120,6,1\ng02,100,5,30,10,3,2\n',
    'utf8',
  );
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', input, '--json'], {
    cwd: SKILL_ROOT,
    encoding: 'utf8',
  });
  const result = JSON.parse(stdout);
  assert.equal(result.ok, true);
  assert.equal(result.groups.length, 2);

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
