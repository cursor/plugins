import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  BENCHMARKS,
  analyzeFunnel,
  gradeOf,
  parseFunnelCsv,
  rate,
  renderMarkdown,
} from '../scripts/funnel.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const SCRIPT = path.join(SKILL_ROOT, 'scripts', 'funnel.mjs');

function row(channel, fr, accepted, reply, order) {
  return {
    channel,
    friend_requests: fr,
    accepted,
    first_reply_30m: reply,
    first_order: order,
  };
}

test('业务用例 1（绿）：各环节达标 → 总体 green、无瓶颈', () => {
  const result = analyzeFunnel([row('门店桌贴', 100, 90, 80, 15)]);
  const entry = result.channels[0];
  assert.equal(entry.overall, 'green');
  assert.equal(entry.bottleneck, null);
  assert.equal(entry.rates.accept, 90);
  assert.equal(entry.rates.reply, 88.9);
  assert.equal(entry.rates.order, 16.7);
  assert.equal(entry.actions.length, 0);
});

test('业务用例 2（红）：通过率 50% → 瓶颈为加人通过，动作含验证语/渠道码', () => {
  const result = analyzeFunnel([row('投放落地页', 100, 50, 40, 3)]);
  const entry = result.channels[0];
  assert.equal(entry.grades.accept, 'red');
  assert.equal(entry.overall, 'red');
  assert.equal(entry.bottleneck, 'accept');
  assert.ok(entry.actions.some((action) => action.includes('验证语')));
});

test('业务用例 3（黄）：首响率 66.7% → 瓶颈为 30 分钟首响', () => {
  const result = analyzeFunnel([row('直播加微', 100, 90, 60, 10)]);
  const entry = result.channels[0];
  assert.equal(entry.grades.reply, 'yellow');
  assert.equal(entry.bottleneck, 'reply');
  assert.ok(entry.actions.some((action) => action.includes('5 分钟内')));
});

test('业务用例 4（未知）：加人数为 0 → 通过率 unknown，不产生 NaN 或除零', () => {
  const result = analyzeFunnel([row('新渠道', 0, 0, 0, 0)]);
  const entry = result.channels[0];
  assert.equal(entry.rates.accept, null);
  assert.equal(entry.grades.accept, 'unknown');
  assert.equal(entry.overall, 'unknown');
  assert.ok(!JSON.stringify(result).includes('NaN'));
});

test('业务用例 5（边界）：阈值 60/85、50/80、5/15 的取级正确', () => {
  assert.equal(gradeOf(60), 'yellow');
  assert.equal(gradeOf(85), 'green');
  assert.equal(gradeOf(59.9), 'red');
  assert.equal(gradeOf(50, BENCHMARKS.reply), 'yellow');
  assert.equal(gradeOf(80, BENCHMARKS.reply), 'green');
  assert.equal(gradeOf(5, BENCHMARKS.order), 'yellow');
  assert.equal(gradeOf(15, BENCHMARKS.order), 'green');
  assert.equal(rate(1, 3), 33.3);
  assert.equal(rate(0, 0), null);
});

test('业务用例 6（信息缺失）：CSV 缺列 → 抛出可读错误', () => {
  assert.throws(
    () => parseFunnelCsv('channel,friend_requests\n门店,100\n'),
    /缺少必填列/,
  );
});

test('业务用例 7（脏数据）：非数字 → 报行号，不打印堆栈', () => {
  assert.throws(
    () => parseFunnelCsv('channel,friend_requests,accepted,first_reply_30m,first_order\n门店,abc,90,80,15\n'),
    /第 2 行 friend_requests 不是非负整数/,
  );
});

test('业务用例 8（多渠道路径）：按渠道聚合、总计等于各项之和', () => {
  const result = analyzeFunnel([
    row('门店', 100, 80, 60, 6),
    row('门店', 50, 40, 30, 2),
    row('投放', 200, 120, 90, 9),
  ]);
  const store = result.channels.find((entry) => entry.channel === '门店');
  assert.equal(store.friend_requests, 150);
  assert.equal(store.accepted, 120);
  assert.equal(result.totals.friend_requests, 350);
  assert.equal(result.totals.accepted, 240);
  assert.ok(renderMarkdown(result).includes('| 合计 | 350 |'));
});

test('CLI：正常输入输出 JSON；找不到文件时退出 1 且无堆栈', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'funnel-cli-'));
  const input = path.join(dir, 'data.csv');
  fs.writeFileSync(
    input,
    'channel,friend_requests,accepted,first_reply_30m,first_order\n门店,100,90,80,15\n',
    'utf8',
  );
  const { stdout } = await execFileAsync(process.execPath, [SCRIPT, '--input', input, '--json'], {
    cwd: SKILL_ROOT,
    encoding: 'utf8',
  });
  const result = JSON.parse(stdout);
  assert.equal(result.ok, true);
  assert.equal(result.channels[0].overall, 'green');

  let error = null;
  try {
    await execFileAsync(process.execPath, [SCRIPT, '--input', path.join(dir, 'missing.csv'), '--json'], {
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
