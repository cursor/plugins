#!/usr/bin/env node

// Checks whether a pull request does nothing but add one new third-party plugin, or make a metadata-only update to one
// existing third-party plugin, so the "Auto-merge new plugins" workflow can merge it without a human reviewer.
//
//   node scripts/check-new-plugin-pr.mjs <base> <head>
//
// <base> is the current tip of main and <head> is the pull request's head commit; both must be in the local clone.
// The script reads git objects only. It never checks out or runs anything from <head>, so it is safe to run from a
// pull_request_target or workflow_run job. It prints the kind of change and the plugin name and exits 0 when the pull
// request qualifies, and prints every reason and exits 1 when it doesn't.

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
// An update may change metadata, docs, and images, but a change to which MCP server the plugin connects to needs a
// person, even when the review bot passed it.
const UPDATE_BLOCKED_FILES = [/^mcp\.json$/];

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

// Every file under a folder at a commit, with its mode. Empty when the folder doesn't exist there.
function filesAt(cwd, rev, folder) {
  return git(cwd, ["ls-tree", "-r", "-z", rev, "--", `${folder}/`])
    .split("\0")
    .filter(Boolean)
    .map((line) => {
      const [info, path] = line.split("\t");
      return { mode: info.split(" ")[0], path };
    });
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

function checkEntry(entry, name, problems) {
  if (entry === null || typeof entry !== "object" || Array.isArray(entry)) {
    problems.push(`${MARKETPLACE}: the "${name}" entry is not an object`);
    return false;
  }
  for (const key of Object.keys(entry)) {
    if (!ENTRY_KEYS.has(key)) problems.push(`${MARKETPLACE}: the "${name}" entry has an unexpected key "${key}"`);
  }
  if (entry.name !== name) problems.push(`${MARKETPLACE}: the entry's name "${entry.name}" is not "${name}"`);
  if (entry.source !== `third_party/${name}`) {
    problems.push(`${MARKETPLACE}: the entry's source "${entry.source}" is not "third_party/${name}"`);
  }
  return true;
}

function checkNewMarketplace({ cwd, base, mergeBase, head, name, problems }) {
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
  if (!checkEntry(entry, name, problems)) return undefined;
  if ((current.plugins ?? []).some((plugin) => plugin?.name === name)) {
    problems.push(`${MARKETPLACE}: main already lists a plugin named "${name}"`);
  }
  return entry;
}

// An update may edit its own entry's description or minClientVersions, but not its name or source, and nothing else.
function checkUpdatedMarketplace({ cwd, mergeBase, head, name, problems }) {
  const text = readFile(cwd, head, MARKETPLACE);
  const before = readJSON(cwd, mergeBase, MARKETPLACE, problems);
  const after = readJSON(cwd, head, MARKETPLACE, problems);
  if (!before || !after) return;

  const { plugins: beforePlugins = [], ...beforeRest } = before;
  const { plugins: afterPlugins = [], ...afterRest } = after;
  if (!isDeepStrictEqual(beforeRest, afterRest)) {
    problems.push(`${MARKETPLACE}: changes fields other than "plugins"`);
  }
  if (!Array.isArray(afterPlugins) || afterPlugins.length !== beforePlugins.length) {
    problems.push(`${MARKETPLACE}: adds or removes plugin entries`);
    return;
  }
  const edited = afterPlugins.flatMap((entry, i) => (isDeepStrictEqual(entry, beforePlugins[i]) ? [] : [i]));
  if (edited.length !== 1 || beforePlugins[edited[0]]?.name !== name) {
    problems.push(`${MARKETPLACE}: must change only the "${name}" entry and no others`);
    return;
  }
  checkEntry(afterPlugins[edited[0]], name, problems);
  // The file is kept as two-space JSON, so this rules out reformatting hidden in an update.
  if (text !== `${JSON.stringify(after, null, 2)}\n`) {
    problems.push(`${MARKETPLACE}: must keep the file's two-space JSON formatting`);
  }
}

function rowPattern(name) {
  const id = escapeRegExp(name);
  return new RegExp(`^\\| \`${id}\` \\| \\[[^\\]|]+\\]\\(third_party/${id}/\\) \\| [^|]+ \\| [^|]+ \\| (.+) \\|$`);
}

// A table cell can't hold a line break, so the row shows a multi-line description with spaces.
function checkRowDescription(match, description, problems) {
  if (typeof description === "string" && match[1] !== description.replace(/\s*\n\s*/g, " ")) {
    problems.push(`${README}: the row's description does not match the marketplace entry's description`);
  }
}

function checkNewReadme({ cwd, mergeBase, head, name, description, problems }) {
  const before = readFile(cwd, mergeBase, README).split("\n");
  const after = readFile(cwd, head, README).split("\n");
  let index = 0;
  while (index < before.length && before[index] === after[index]) index++;
  if (after.length !== before.length + 1 || !isDeepStrictEqual(after.slice(index + 1), before.slice(index))) {
    problems.push(`${README}: must add exactly one line and change no others`);
    return;
  }

  const row = after[index];
  const match = rowPattern(name).exec(row);
  if (!match) {
    problems.push(`${README}: the added line is not a plugin table row for "${name}": ${row}`);
    return;
  }
  if (!after[index - 1]?.startsWith("|")) {
    problems.push(`${README}: the added row is not inside the plugin table`);
  }
  checkRowDescription(match, description, problems);
}

function checkUpdatedReadme({ cwd, mergeBase, head, name, description, problems }) {
  const before = readFile(cwd, mergeBase, README).split("\n");
  const after = readFile(cwd, head, README).split("\n");
  const edited = after.flatMap((line, i) => (line === before[i] ? [] : [i]));
  if (after.length !== before.length || edited.length !== 1) {
    problems.push(`${README}: must change exactly one line and add or remove none`);
    return;
  }
  const pattern = rowPattern(name);
  const match = pattern.exec(after[edited[0]]);
  if (!pattern.test(before[edited[0]]) || !match) {
    problems.push(`${README}: the changed line is not the plugin table row for "${name}": ${after[edited[0]]}`);
    return;
  }
  checkRowDescription(match, description, problems);
}

function serverMaps(config) {
  if (config === null || typeof config !== "object") return [];
  if (Array.isArray(config)) return config.flatMap(serverMaps);
  const servers = config.mcpServers ?? config;
  return servers !== null && typeof servers === "object" && !Array.isArray(servers) ? [servers] : [];
}

// Checks the plugin as it is at <head>. `files` holds every file in the folder there. Returns the manifest.
function checkManifest({ cwd, head, name, files, problems }) {
  const root = `third_party/${name}`;
  const manifestPath = `${root}/.cursor-plugin/plugin.json`;
  if (!files.has(manifestPath)) {
    problems.push(`${root}: missing .cursor-plugin/plugin.json`);
    return undefined;
  }
  const manifest = readJSON(cwd, head, manifestPath, problems);
  if (!manifest) return undefined;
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
  const mcpFiles = new Set(files.has(`${root}/mcp.json`) ? [`${root}/mcp.json`] : []);
  for (const path of stringsIn(manifest.mcpServers)) mcpFiles.add(posix.join(root, path));
  for (const path of mcpFiles) {
    if (!files.has(path)) {
      problems.push(`${manifestPath}: "mcpServers" points at ${path}, which is not in the plugin folder`);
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
  return manifest;
}

// Returns { kind: "new" | "update", name, problems }. The pull request qualifies when problems is empty.
export function checkPluginPr({ cwd = process.cwd(), base, head }) {
  const problems = [];
  let mergeBase;
  try {
    mergeBase = git(cwd, ["merge-base", base, head]).trim();
  } catch {
    return { problems: [`no merge base between ${base} and ${head}`] };
  }

  const pluginChanges = [];
  const names = new Set();
  let marketplaceChanged = false;
  let readmeChanged = false;
  for (const change of changes(cwd, mergeBase, head)) {
    const { oldMode, newMode, status, path } = change;
    if (path === MARKETPLACE || path === README) {
      if (status !== "M" || oldMode !== "100644" || newMode !== "100644") {
        problems.push(`${path}: must be modified in place, not added, deleted, or changed in mode`);
      }
      if (path === MARKETPLACE) marketplaceChanged = true;
      else readmeChanged = true;
      continue;
    }
    const match = /^third_party\/([^/]+)\/(.+)$/.exec(path);
    if (!match) {
      problems.push(`${path}: only files inside one third_party/<name>/ folder are allowed (status ${status})`);
      continue;
    }
    names.add(match[1]);
    pluginChanges.push({ ...change, file: match[2] });
  }

  if (names.size !== 1) {
    problems.push(`must change files under exactly one third_party/<name>/ folder (found ${names.size})`);
    return { problems };
  }
  const [name] = names;
  const root = `third_party/${name}`;
  const kind = filesAt(cwd, mergeBase, root).length > 0 ? "update" : "new";
  const existing = git(cwd, ["ls-tree", "--name-only", `${base}:third_party`]).split("\n").filter(Boolean);

  if (kind === "new") {
    if (!NAME.test(name)) problems.push(`${root}: "${name}" is not a valid plugin name`);
    if (!marketplaceChanged) problems.push(`${MARKETPLACE}: must add an entry for "${name}"`);
    if (!readmeChanged) problems.push(`${README}: must add a table row for "${name}"`);
    if (existing.some((folder) => folder.toLowerCase() === name.toLowerCase())) {
      problems.push(`${root}: already exists on main`);
    }
  } else {
    if (!existing.includes(name)) problems.push(`${root}: no longer exists on main`);
    for (const { status, path, file } of pluginChanges) {
      if (status !== "A" && status !== "M") {
        problems.push(`${path}: an update may only add or edit files, not delete, rename, or retype them (status ${status})`);
      } else if (UPDATE_BLOCKED_FILES.some((pattern) => pattern.test(file))) {
        problems.push(`${path}: changes the plugin's MCP server config, which needs a human review`);
      }
    }
  }

  // The whole plugin folder at <head> has to meet the same rules, so an update can't auto-merge into a plugin that
  // already ships something a person has to review.
  const files = filesAt(cwd, head, root);
  for (const { mode, path } of files) {
    const file = path.slice(root.length + 1);
    if (mode !== "100644") {
      problems.push(`${path}: must be a regular, non-executable file (mode ${mode})`);
    }
    const folder = file.split("/")[0];
    if (BLOCKED_FOLDERS.includes(folder)) {
      problems.push(`${path}: is in ${folder}/, which needs a human review`);
    } else if (!PLUGIN_FILES.some((pattern) => pattern.test(file))) {
      problems.push(`${path}: not a file type plugins may contain to be merged automatically`);
    }
  }

  const context = { cwd, base, mergeBase, head, name, files: new Set(files.map(({ path }) => path)), problems };
  const manifest = checkManifest(context);
  if (kind === "new") {
    if (marketplaceChanged) {
      const entry = checkNewMarketplace(context);
      if (readmeChanged) checkNewReadme({ ...context, description: entry?.description });
    }
    return { kind, name, problems };
  }

  const before = readJSON(cwd, mergeBase, `${root}/.cursor-plugin/plugin.json`, []);
  if (manifest && (!before || !isDeepStrictEqual(manifest.mcpServers, before.mcpServers))) {
    problems.push(`${root}/.cursor-plugin/plugin.json: changes "mcpServers", which needs a human review`);
  }
  if (marketplaceChanged) checkUpdatedMarketplace(context);
  if (readmeChanged) {
    const entry = readJSON(cwd, head, MARKETPLACE, problems)?.plugins?.find((plugin) => plugin?.name === name);
    if (!entry) problems.push(`${MARKETPLACE}: has no entry for "${name}"`);
    checkUpdatedReadme({ ...context, description: entry?.description });
  }
  return { kind, name, problems };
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
  const { kind, name, problems } = checkPluginPr({ base, head });
  const eligible = problems.length === 0;
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, `eligible=${eligible}\nname=${eligible ? name : ""}\n`);
  }
  if (!eligible) {
    console.log("Not eligible for auto-merge:");
    for (const problem of problems) console.log(`  - ${printable(problem)}`);
  } else if (kind === "new") {
    console.log(`Adds only the new third-party plugin "${name}".`);
  } else {
    console.log(`Only updates the existing third-party plugin "${name}".`);
  }
  process.exit(eligible ? 0 : 1);
}
