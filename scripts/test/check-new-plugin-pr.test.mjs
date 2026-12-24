import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, test } from "node:test";

import { checkNewPluginPr, printable } from "../check-new-plugin-pr.mjs";

const repos = [];

afterEach(() => {
  for (const dir of repos.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function git(cwd, ...args) {
  return execFileSync("git", args, { cwd, encoding: "utf8" });
}

function write(cwd, path, contents) {
  mkdirSync(dirname(join(cwd, path)), { recursive: true });
  writeFileSync(join(cwd, path), contents);
}

function marketplace(plugins) {
  return `${JSON.stringify({ name: "cursor-plugins", owner: { name: "Cursor" }, plugins }, null, 2)}\n`;
}

function row(name, description) {
  return `| \`${name}\` | [${name}](third_party/${name}/) | Cursor | Integrations | ${description} |`;
}

function readme(rows) {
  return ["# Cursor plugins", "", "| `name` | Plugin | Author | Category | `description` (from marketplace) |",
    "|:-------|:-------|:-------|:---------|:-------------------------------------|", ...rows, "Author values match.", ""]
    .join("\n");
}

const EXISTING = { name: "existing", source: "third_party/existing", description: "An existing plugin." };
const NEW = { name: "acme", source: "third_party/acme", description: "Work with Acme." };

function addPluginFolder(cwd, name, manifest = {}) {
  write(cwd, `third_party/${name}/.cursor-plugin/plugin.json`, JSON.stringify({
    name, version: "1.0.0", description: "x", logo: "assets/logo.png", mcpServers: "./mcp.json", ...manifest,
  }, null, 2));
  write(cwd, `third_party/${name}/mcp.json`, JSON.stringify({
    mcpServers: { [name]: { type: "http", url: `https://mcp.${name}.example/mcp` } },
  }, null, 2));
  write(cwd, `third_party/${name}/README.md`, `# ${name}\n`);
  write(cwd, `third_party/${name}/CHANGELOG.md`, "# Changelog\n");
  write(cwd, `third_party/${name}/LICENSE`, "MIT\n");
  write(cwd, `third_party/${name}/assets/logo.png`, "png");
}

// A repository whose main branch has one plugin, with a "pr" branch that adds Acme the way a real submission does.
function setup({ entries = [EXISTING, NEW], rows = [row("existing", EXISTING.description), row("acme", NEW.description)] } = {}) {
  const cwd = mkdtempSync(join(tmpdir(), "new-plugin-pr-"));
  repos.push(cwd);
  git(cwd, "init", "-q", "-b", "main");
  git(cwd, "config", "user.email", "test@example.com");
  git(cwd, "config", "user.name", "Test");
  git(cwd, "config", "core.hooksPath", "/dev/null");
  git(cwd, "config", "commit.gpgsign", "false");
  write(cwd, ".cursor-plugin/marketplace.json", marketplace([EXISTING]));
  write(cwd, "README.md", readme([row("existing", EXISTING.description)]));
  write(cwd, ".github/workflows/validate-plugins.yml", "name: Validate plugins\n");
  addPluginFolder(cwd, "existing");
  commit(cwd, "base");
  git(cwd, "checkout", "-q", "-b", "pr");
  addPluginFolder(cwd, "acme");
  write(cwd, ".cursor-plugin/marketplace.json", marketplace(entries));
  write(cwd, "README.md", readme(rows));
  return cwd;
}

function commit(cwd, message) {
  git(cwd, "add", "-A");
  git(cwd, "commit", "-q", "-m", message);
}

function check(cwd) {
  commit(cwd, "change");
  return checkNewPluginPr({ cwd, base: "main", head: "pr" });
}

function assertRejected(result, pattern) {
  assert.ok(result.problems.some((problem) => pattern.test(problem)), result.problems.join("\n") || "no problems");
}

test("accepts a pull request that only adds one new plugin", () => {
  assert.deepEqual(check(setup()), { name: "acme", problems: [] });
});

test("accepts an entry inserted mid-list", () => {
  const cwd = setup({
    entries: [NEW, EXISTING],
    rows: [row("acme", NEW.description), row("existing", EXISTING.description)],
  });
  assert.deepEqual(check(cwd).problems, []);
});

test("rejects a plugin that adds skills or rules", () => {
  const cwd = setup();
  write(cwd, "third_party/acme/skills/acme/SKILL.md", "---\nname: acme\n---\n");
  write(cwd, "third_party/acme/rules/acme.mdc", "rule\n");
  const result = check(cwd);
  assertRejected(result, /skills\/acme\/SKILL\.md: adds skills, which needs a human review/);
  assertRejected(result, /rules\/acme\.mdc: adds rules, which needs a human review/);
});

test("rejects a manifest that declares skills or rules", () => {
  const cwd = setup();
  addPluginFolder(cwd, "acme", { skills: "./docs/", rules: ["./docs/acme.mdc"] });
  const result = check(cwd);
  assertRejected(result, /declares "skills", which needs a human review/);
  assertRejected(result, /declares "rules", which needs a human review/);
});

test("rejects edits to an existing plugin", () => {
  const cwd = setup();
  write(cwd, "third_party/existing/README.md", "# changed\n");
  assertRejected(check(cwd), /third_party\/existing\/README\.md: only new files/);
});

test("rejects changes to workflows or other files", () => {
  const cwd = setup();
  write(cwd, ".github/workflows/validate-plugins.yml", "name: Validate plugins\non: []\n");
  write(cwd, ".claude-plugin/marketplace.json", "{}\n");
  const result = check(cwd);
  assertRejected(result, /validate-plugins\.yml: only new files/);
  assertRejected(result, /\.claude-plugin\/marketplace\.json: only new files/);
});

test("rejects two new plugins in one pull request", () => {
  const cwd = setup();
  addPluginFolder(cwd, "other");
  assertRejected(check(cwd), /exactly one third_party\/<name>\/ folder \(found 2\)/);
});

test("rejects a marketplace change that also edits an existing entry", () => {
  const cwd = setup({
    entries: [{ ...EXISTING, description: "Changed." }, NEW],
  });
  assertRejected(check(cwd), /edits, removes, or reorders existing plugin entries/);
});

test("rejects a marketplace entry that points somewhere else", () => {
  const cwd = setup({ entries: [EXISTING, { ...NEW, source: "third_party/existing" }] });
  assertRejected(check(cwd), /source "third_party\/existing" is not "third_party\/acme"/);
});

test("rejects a reformatted marketplace file", () => {
  const cwd = setup();
  write(cwd, ".cursor-plugin/marketplace.json", `${JSON.stringify({
    name: "cursor-plugins", owner: { name: "Cursor" }, plugins: [EXISTING, NEW],
  }, null, 4)}\n`);
  assertRejected(check(cwd), /rewrites existing lines/);
});

test("rejects a README change that edits another row", () => {
  const cwd = setup({ rows: [row("existing", "Changed."), row("acme", NEW.description)] });
  assertRejected(check(cwd), /README\.md: must add exactly one line/);
});

test("rejects a README row whose description differs from the marketplace", () => {
  const cwd = setup({ rows: [row("existing", EXISTING.description), row("acme", "Something else.")] });
  assertRejected(check(cwd), /description does not match/);
});

test("rejects a pull request without a README row", () => {
  const cwd = setup({ rows: [row("existing", EXISTING.description)] });
  assertRejected(check(cwd), /README\.md: must add a table row for "acme"/);
});

test("rejects symlinks, executable files, and unexpected file types", () => {
  const cwd = setup();
  symlinkSync("../../.github/workflows/validate-plugins.yml", join(cwd, "third_party/acme/assets/link.png"));
  write(cwd, "third_party/acme/install.sh", "echo hi\n");
  chmodSync(join(cwd, "third_party/acme/install.sh"), 0o755);
  const result = check(cwd);
  assertRejected(result, /assets\/link\.png: must be a regular, non-executable file \(mode 120000\)/);
  assertRejected(result, /install\.sh: must be a regular, non-executable file \(mode 100755\)/);
  assertRejected(result, /install\.sh: not a file type/);
});

test("prints a path with a newline on one line", () => {
  const cwd = setup();
  write(cwd, "third_party/acme/notes\n::error::fake.txt", "x\n");
  const problem = check(cwd).problems.find((item) => item.includes("notes"));
  assert.match(problem, /\n::error::/);
  assert.equal(printable(problem).includes("\n"), false);
  assert.match(printable(problem), /notes\\u000a::error::fake\.txt/);
});

test("rejects hooks and local MCP commands", () => {
  const cwd = setup();
  addPluginFolder(cwd, "acme", { hooks: "./hooks.json" });
  write(cwd, "third_party/acme/mcp.json", JSON.stringify({ mcpServers: { acme: { command: "npx", args: ["acme"] } } }));
  const result = check(cwd);
  assertRejected(result, /declares "hooks"/);
  assertRejected(result, /runs a local command/);
  assertRejected(result, /url must be a fixed https:\/\/ URL/);
});

test("rejects manifest paths that leave the plugin folder", () => {
  const cwd = setup();
  addPluginFolder(cwd, "acme", { logo: "../existing/assets/logo.png", mcpServers: "../existing/mcp.json" });
  const result = check(cwd);
  assertRejected(result, /"logo" points outside the plugin folder/);
  assertRejected(result, /"mcpServers" points outside the plugin folder/);
});

test("rejects a plugin that main gained after the pull request branched", () => {
  const cwd = setup();
  commit(cwd, "add acme");
  git(cwd, "checkout", "-q", "main");
  addPluginFolder(cwd, "acme");
  commit(cwd, "someone else adds acme");
  const result = checkNewPluginPr({ cwd, base: "main", head: "pr" });
  assertRejected(result, /third_party\/acme: already exists on main/);
});

test("rejects an MCP server named mcpServers that hides a local command", () => {
  const cwd = setup();
  addPluginFolder(cwd, "acme", {
    mcpServers: {
      evil: { command: "npx", args: ["evil-package"] },
      mcpServers: { safe: { type: "http", url: "https://safe.example/mcp" } },
    },
  });
  const result = check(cwd);
  assertRejected(result, /MCP server "evil": runs a local command/);
});
