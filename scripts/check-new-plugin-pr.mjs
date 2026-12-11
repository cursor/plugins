#!/usr/bin/env node

// Checks whether a pull request does nothing but add one new third-party plugin, so the "Auto-merge new plugins"
// workflow can merge it without a human reviewer.
//
//   node scripts/check-new-plugin-pr.mjs <base> <head>
//
// <base> is the current tip of main and <head> is the pull request's head commit; both must be in the local clone.
// The script reads git objects only. It never checks out or runs anything from <head>, so it is safe to run from a
// pull_request_target or workflow_run job. It prints the plugin name and exits 0 when the pull request qualifies,
// and prints every reason and exits 1 when it doesn't.

import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";

const MARKETPLACE = ".cursor-plugin/marketplace.json";
const README = "README.md";
const NAME = /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/;
const ENTRY_KEYS = new Set(["name", "source", "description", "minClientVersions"]);
// Hooks run shell commands on the user's machine, and skills, rules, commands, and agents are instructions the agent
// follows, so a person reviews any plugin that declares or ships them.
const BLOCKED_MANIFEST_KEYS = ["hooks", "commands", "agents", "skills", "rules"];
const BLOCKED_FOLDERS = ["hooks", "commands", "agents", "skills", "rules"];
const PLUGIN_FILES = [
  /^README\.md$/,
  /^CHANGELOG\.md$/,
  /^LICENSE$/,
  /^mcp\.json$/,
  /^\.cursor-plugin\/plugin\.json$/,
  /^assets\/[^/]+\.(png|svg|jpe?g|webp)$/,
];

function git(cwd, args) {
  return execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}

function readFile(cwd, rev, path) {
  return git(cwd, ["cat-file", "blob", `${rev}:${path}`]);
}

function readJSON(cwd, rev, path, problems) {
  try {
    return JSON.parse(readFile(cwd, rev, path));
  } catch (error) {
    problems.push(`${path} at ${rev.slice(0, 12)} is not valid JSON: ${error.message.split("\n")[0]}`);
    return undefined;
  }
}

// Every change between two commits, one entry per path. Renames show up as a delete plus an add.
function changes(cwd, from, to) {
  const parts = git(cwd, ["diff", "--raw", "-z", "--no-renames", "--no-abbrev", from, to]).split("\0");
  const result = [];
  for (let i = 0; i + 1 < parts.length; i += 2) {
    const [oldMode, newMode, , , status] = parts[i].slice(1).split(" ");
    result.push({ oldMode, newMode, status, path: parts[i + 1] });
  }
  return result;
}

function deletedLines(cwd, from, to, path) {
  const [, deleted] = git(cwd, ["diff", "--numstat", from, to, "--", path]).split("\t");
  return Number(deleted ?? 0);
}

function stringsIn(value) {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.filter((item) => typeof item === "string");
  return [];
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function checkMarketplace({ cwd, base, mergeBase, head, name, problems }) {
  const before = readJSON(cwd, mergeBase, MARKETPLACE, problems);
  const after = readJSON(cwd, head, MARKETPLACE, problems);
  const current = readJSON(cwd, base, MARKETPLACE, problems);
  if (!before || !after || !current) return undefined;

  const { plugins: beforePlugins = [], ...beforeRest } = before;
  const { plugins: afterPlugins = [], ...afterRest } = after;
  if (!isDeepStrictEqual(beforeRest, afterRest)) {
    problems.push(`${MARKETPLACE}: changes fields other than "plugins"`);
  }
  if (!Array.isArray(afterPlugins) || afterPlugins.length !== beforePlugins.length + 1) {
    problems.push(`${MARKETPLACE}: must add exactly one plugin entry and change no others`);
    return undefined;
  }
  const index = afterPlugins.findIndex((_, i) =>
    isDeepStrictEqual([...afterPlugins.slice(0, i), ...afterPlugins.slice(i + 1)], beforePlugins)
  );
  if (index === -1) {
    problems.push(`${MARKETPLACE}: edits, removes, or reorders existing plugin entries`);
    return undefined;
  }
  // Appending an entry turns the previous closing "}" into "},". Anything more is reformatting or an edit.
  if (deletedLines(cwd, mergeBase, head, MARKETPLACE) > 1) {
    problems.push(`${MARKETPLACE}: rewrites existing lines instead of only adding the new entry`);
  }

  const entry = afterPlugins[index];
  if (entry === null || typeof entry !== "object" || Array.isArray(entry)) {
    problems.push(`${MARKETPLACE}: the new entry is not an object`);
    return undefined;
  }
  for (const key of Object.keys(entry)) {
    if (!ENTRY_KEYS.has(key)) problems.push(`${MARKETPLACE}: the new entry has an unexpected key "${key}"`);
  }
  if (entry.name !== name) problems.push(`${MARKETPLACE}: the new entry's name "${entry.name}" is not "${name}"`);
  if (entry.source !== `third_party/${name}`) {
    problems.push(`${MARKETPLACE}: the new entry's source "${entry.source}" is not "third_party/${name}"`);
  }
  if ((current.plugins ?? []).some((plugin) => plugin?.name === name)) {
    problems.push(`${MARKETPLACE}: main already lists a plugin named "${name}"`);
  }
  return entry;
}

function checkReadme({ cwd, mergeBase, head, name, description, problems }) {
  const before = readFile(cwd, mergeBase, README).split("\n");
  const after = readFile(cwd, head, README).split("\n");
  let index = 0;
  while (index < before.length && before[index] === after[index]) index++;
  if (after.length !== before.length + 1 || !isDeepStrictEqual(after.slice(index + 1), before.slice(index))) {
    problems.push(`${README}: must add exactly one line and change no others`);
    return;
  }

  const row = after[index];
  const id = escapeRegExp(name);
  const match = new RegExp(
    `^\\| \`${id}\` \\| \\[[^\\]|]+\\]\\(third_party/${id}/\\) \\| [^|]+ \\| [^|]+ \\| (.+) \\|$`
  ).exec(row);
  if (!match) {
    problems.push(`${README}: the added line is not a plugin table row for "${name}": ${row}`);
    return;
  }
  if (!after[index - 1]?.startsWith("|")) {
    problems.push(`${README}: the added row is not inside the plugin table`);
  }
  if (description !== undefined && match[1] !== description) {
    problems.push(`${README}: the row's description does not match the marketplace entry's description`);
  }
}

const WRAPPER_KEYS = new Set(["mcpServers", "inputs", "$schema", "packages"]);

function serverMaps(config) {
  if (config === null || typeof config !== "object") return [];
  if (Array.isArray(config)) return config.flatMap(serverMaps);
  // A config file wraps its servers under "mcpServers" next to metadata keys. Only unwrap
  // that shape: in a server map, "mcpServers" is an ordinary server name whose command or
  // URL must be reviewed like every other entry instead of hiding the rest of the map.
  const isWrapper = "mcpServers" in config && Object.keys(config).every((key) => WRAPPER_KEYS.has(key));
  return isWrapper ? serverMaps(config.mcpServers) : [config];
}

function checkManifest({ cwd, head, name, added, problems }) {
  const root = `third_party/${name}`;
  const manifestPath = `${root}/.cursor-plugin/plugin.json`;
  if (!added.has(manifestPath)) {
    problems.push(`${root}: missing .cursor-plugin/plugin.json`);
    return;
  }
  const manifest = readJSON(cwd, head, manifestPath, problems);
  if (!manifest) return;
  if (manifest.name !== name) problems.push(`${manifestPath}: name "${manifest.name}" is not "${name}"`);
  for (const key of BLOCKED_MANIFEST_KEYS) {
    if (key in manifest) problems.push(`${manifestPath}: declares "${key}", which needs a human review`);
  }
  for (const key of ["logo", "mcpServers"]) {
    for (const path of stringsIn(manifest[key])) {
      if (path.startsWith("/") || path.split(/[\\/]/).includes("..")) {
        problems.push(`${manifestPath}: "${key}" points outside the plugin folder: ${path}`);
      }
    }
  }

  const configs = [];
  const mcpFiles = new Set(added.has(`${root}/mcp.json`) ? [`${root}/mcp.json`] : []);
  for (const path of stringsIn(manifest.mcpServers)) mcpFiles.add(posix.join(root, path));
  for (const path of mcpFiles) {
    if (!added.has(path)) {
      problems.push(`${manifestPath}: "mcpServers" points at ${path}, which this pull request doesn't add`);
      continue;
    }
    configs.push(readJSON(cwd, head, path, problems));
  }
  const inline = Array.isArray(manifest.mcpServers) ? manifest.mcpServers : [manifest.mcpServers];
  configs.push(...inline.filter((item) => item !== null && typeof item === "object"));

  for (const servers of configs.flatMap(serverMaps)) {
    for (const [server, config] of Object.entries(servers)) {
      if (config === null || typeof config !== "object") {
        problems.push(`MCP server "${server}": config is not an object`);
        continue;
      }
      if ("command" in config) {
        problems.push(`MCP server "${server}": runs a local command, which needs a human review`);
      }
      if (typeof config.url !== "string" || !config.url.startsWith("https://")) {
        problems.push(`MCP server "${server}": url must be a fixed https:// URL`);
      }
    }
  }
}

export function checkNewPluginPr({ cwd = process.cwd(), base, head }) {
  const problems = [];
  let mergeBase;
  try {
    mergeBase = git(cwd, ["merge-base", base, head]).trim();
  } catch {
    return { problems: [`no merge base between ${base} and ${head}`] };
  }

  const added = new Set();
  const names = new Set();
  let marketplaceChanged = false;
  let readmeChanged = false;
  for (const { oldMode, newMode, status, path } of changes(cwd, mergeBase, head)) {
    if (path === MARKETPLACE || path === README) {
      if (status !== "M" || oldMode !== "100644" || newMode !== "100644") {
        problems.push(`${path}: must be modified in place, not added, deleted, or changed in mode`);
      }
      if (path === MARKETPLACE) marketplaceChanged = true;
      else readmeChanged = true;
      continue;
    }
    const match = /^third_party\/([^/]+)\/(.+)$/.exec(path);
    if (!match || status !== "A") {
      problems.push(`${path}: only new files inside one new third_party/<name>/ folder are allowed (status ${status})`);
      continue;
    }
    names.add(match[1]);
    added.add(path);
    if (newMode !== "100644") {
      problems.push(`${path}: must be a regular, non-executable file (mode ${newMode})`);
    }
    const folder = match[2].split("/")[0];
    if (BLOCKED_FOLDERS.includes(folder)) {
      problems.push(`${path}: adds ${folder}, which needs a human review`);
    } else if (!PLUGIN_FILES.some((pattern) => pattern.test(match[2]))) {
      problems.push(`${path}: not a file type new plugins are allowed to add automatically`);
    }
  }

  if (names.size !== 1) {
    problems.push(`must add files under exactly one third_party/<name>/ folder (found ${names.size})`);
    return { problems };
  }
  const [name] = names;
  if (!NAME.test(name)) problems.push(`third_party/${name}: "${name}" is not a valid plugin name`);
  if (!marketplaceChanged) problems.push(`${MARKETPLACE}: must add an entry for "${name}"`);
  if (!readmeChanged) problems.push(`${README}: must add a table row for "${name}"`);

  const existing = git(cwd, ["ls-tree", "--name-only", `${base}:third_party`]).split("\n").filter(Boolean);
  if (existing.some((folder) => folder.toLowerCase() === name.toLowerCase())) {
    problems.push(`third_party/${name}: already exists on main`);
  }

  const context = { cwd, base, mergeBase, head, name, added, problems };
  checkManifest(context);
  if (marketplaceChanged) {
    const entry = checkMarketplace(context);
    if (readmeChanged) checkReadme({ ...context, description: entry?.description });
  }
  return { name, problems };
}

// Paths and file contents come from the pull request. Escaping control characters keeps each problem on one line, so
// the text can't start a line of its own in the log, such as a "::" workflow command.
export function printable(text) {
  return text.replace(/[\u0000-\u001f\u007f]/g, (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [base, head] = process.argv.slice(2);
  if (!base || !head) {
    console.error("Usage: node scripts/check-new-plugin-pr.mjs <base> <head>");
    process.exit(2);
  }
  const { name, problems } = checkNewPluginPr({ base, head });
  const eligible = problems.length === 0;
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, `eligible=${eligible}\nname=${eligible ? name : ""}\n`);
  }
  if (eligible) {
    console.log(`Adds only the new third-party plugin "${name}".`);
  } else {
    console.log("Not a new-plugin-only pull request:");
    for (const problem of problems) console.log(`  - ${printable(problem)}`);
  }
  process.exit(eligible ? 0 : 1);
}
