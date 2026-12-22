import { strict as assert } from "node:assert";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("generates the same skill for LF and CRLF source", () => {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const copy = mkdtempSync(join(tmpdir(), "pstack-generator-"));
  try {
    cpSync(join(root, "pstack"), join(copy, "pstack"), { recursive: true });
    mkdirSync(join(copy, "scripts"));
    cpSync(join(root, "scripts", "generate-pstack-harness-trees.mjs"), join(copy, "scripts", "generate-pstack-harness-trees.mjs"));
    const run = (...args) => spawnSync(process.execPath, [join(copy, "scripts", "generate-pstack-harness-trees.mjs"), ...args], { encoding: "utf8" });
    const source = join(copy, "pstack", "skills", "architect", "SKILL.md");
    const output = join(copy, "harness", "pstack", "claude-code", "skills", "architect", "SKILL.md");
    const original = readFileSync(source, "utf8");
    let result = run();
    assert.equal(result.status, 0, result.stdout + result.stderr);
    const expected = readFileSync(output, "utf8");
    writeFileSync(source, original.replace(/\r?\n/g, "\r\n"));
    result = run();
    assert.equal(result.status, 0, result.stdout + result.stderr);
    const actual = readFileSync(output, "utf8");
    assert.equal(actual.replace(/\r\n/g, "\n"), expected.replace(/\r\n/g, "\n"));
    assert.equal(actual.replace(/\r\n/g, "").includes("\n"), false);
    result = run("--check");
    assert.equal(result.status, 0, result.stdout + result.stderr);
    writeFileSync(source, original.replace(/^name:.*$/m, "name: wrong").replace(/\r?\n/g, "\r\n"));
    result = run("--check");
    assert.equal(result.status, 1);
    assert.match(result.stdout, /has name "wrong"/);
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
});
