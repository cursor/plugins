import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
const root = fileURLToPath(new URL("../", import.meta.url));
const endpoint = "https://klingai.com/mcp/plugin";
const configs = ["mcp.json"];
for (const path of configs) test(`${path} uses the exact regional production endpoint`, () => {
  const config = JSON.parse(readFileSync(resolve(root, path), "utf8"));
  const servers = Object.entries(config.mcpServers).filter(([name]) => /kling/i.test(name));
  assert.equal(servers.length, 1);
  const url = servers[0][1].url ?? servers[0][1].serverUrl;
  assert.equal(url, endpoint);
});
test("routing reference resolves operational links inside this host package", () => {
  const path = resolve(root, "skills/kling-ai/references/workflow-routing.md");
  const content = readFileSync(path, "utf8");
  for (const [, target] of content.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    if (/^[a-z][a-z\d+.-]*:/i.test(target)) continue;
    const [file, anchor] = target.split("#");
    const destination = file ? resolve(dirname(path), file) : path;
    assert.ok(existsSync(destination), `Missing routing reference: ${target}`);
    if (anchor && file) {
      const headings = [...readFileSync(destination, "utf8").matchAll(/^#{1,6} (.+)$/gm)]
        .map(([, title]) => title.toLowerCase().replace(/[^\w -]/g, "").replace(/ /g, "-"));
      assert.ok(headings.includes(anchor), `Missing routing section: ${target}`);
    }
  }
});

test("Cursor Rule uses the same endpoint and remote-first routing", () => {
  const rule = readFileSync(resolve(root, "rules/kling-ai.mdc"), "utf8");
  assert.ok(rule.includes(endpoint));
  assert.match(rule, /complete tool declarations/);
  assert.match(rule, /skill_catalog/);
  assert.match(rule, /Prompt-only.*read-only catalog routing/);
  assert.doesNotMatch(rule, /deliver the text without MCP calls/);
});

test("text-only entry cannot bypass read-only workflow routing", () => {
  const entry = readFileSync(resolve(root, 'skills/kling-ai/SKILL.md'), "utf8");
  assert.doesNotMatch(entry, /needs no MCP call|只写提示词或分镜时直接交付|仅创作时交付所需文本即结束/);
});
