#!/usr/bin/env node

import { chmodSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, posix, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PSTACK = join(ROOT, "pstack");
const SKILLS = join(PSTACK, "skills");
// Outside pstack/ so Cursor, which copies the whole plugin folder, does not install this tree too.
const OUT = join(ROOT, "harness", "pstack");
const TARGETS = [
  { tree: "claude-code", name: "Claude Code" },
  { tree: "antigravity", name: "Google Antigravity" },
].map((target) => ({ ...target, adapter: `docs/harness/${target.tree}.md` }));
const GUIDE = "docs/guide";
const COMMAND = "node scripts/generate-pstack-harness-trees.mjs";
const GITHUB = "https://github.com/cursor/plugins";
const LINK = /\]\(([^)\s]+)\)/g;
const README = `# pstack harness tree

This folder is generated from \`pstack/skills\`, \`pstack/agents\`, \`pstack/${GUIDE}\`, \`pstack/docs/harness\`, \`pstack/README.md\`, \`pstack/LICENSE\`, and \`pstack/plugin.json\`. Do not edit it by hand.

Cursor uses \`pstack/\` directly. Claude Code installs \`claude-code/\`, and Google Antigravity installs \`antigravity/\`. Each tree leaves out the rest of \`pstack/\`, such as \`pstack/automations\`. A relative link to a pstack file that the tree leaves out points at that file on GitHub \`main\` instead.

Antigravity also bundles \`pstack/assets/logo.png\`. After editing those sources, run \`${COMMAND}\` from the repository root and commit the result.
`;

const TERMS = [
  { key: "`Task`", re: /`Task`|\bTask (tool|subagent|call)/ },
  { key: "`AskQuestion`", re: /AskQuestion/ },
  { key: "todolist", re: /\btodo ?list\b/i },
  { key: "generalPurpose", re: /generalPurpose/ },
  { key: "poteto-agent", re: /poteto-agent/ },
  { key: "comment-sicko", re: /comment-sicko/ },
  { key: "`readonly: true`", re: /readonly: (true|false)|readonly\/Ask/ },
  { key: "`environment: \"cloud\"`", re: /environment: "(cloud|local)"/ },
  { key: "cloud_base_branch", re: /cloud_base_branch/ },
  { key: "`run_in_background: true`", re: /run_in_background/ },
  { key: "`resume`", re: /`resume`/ },
  { key: "`file_attachments`", re: /file_attachments/ },
  { key: "claude-", re: /\bclaude-[a-z]+-\d/ },
  { key: "grok-", re: /\bgrok-\d/ },
  { key: "gpt-", re: /\bgpt-\d/ },
  { key: "inherit-parent", re: /inherit-parent/ },
  { key: "pstack-models.mdc", re: /pstack-models\.mdc/ },
  { key: ".cursor/skills/", re: /\.cursor\/skills/ },
  { key: "~/.cursor/plugins/", re: /\.cursor\/plugins|\.cursor-plugin/ },
  { key: ".cursor/rules/", re: /\.cursor\/rules|always-applied rule/ },
  { key: "agent-transcripts", re: /agent-transcripts|\.cursor\/projects/ },
  { key: "Cursor-only features", re: /Bugbot|Cursor [Aa]utomation|cursor\.(sh|com)\/automations|[Cc]loud [Aa]gent|built-in PR tool/ },
];
const ROUTE_KEY = "Run another pstack skill";
const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name === ".DS_Store" || name === "node_modules") return [];
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function file(path) {
  return { bytes: readFileSync(path), executable: (statSync(path).mode & 0o111) !== 0 };
}

const skills = readdirSync(SKILLS).filter((name) => existsSync(join(SKILLS, name, "SKILL.md")));

function classify(skill) {
  const dir = join(SKILLS, skill);
  const others = skills.filter((name) => name !== skill).join("|");
  const route = new RegExp(`the \\*\\*(?<bold>${others})\\*\\* skill|\`/(?<command>${others})\``, "g");
  const linksToSkill = (line, name) => line.includes(`(../${name}/`);
  const namesBareSkill = (line) =>
    [...line.matchAll(route)].some(({ groups }) => !linksToSkill(line, groups.bold ?? groups.command));
  const usesCursorNames = new Set();
  for (const path of walk(dir).filter((path) => path.endsWith(".md"))) {
    const text = readFileSync(path, "utf8");
    for (const term of TERMS) if (term.re.test(text)) usesCursorNames.add(term.key);
    if (text.split("\n").some(namesBareSkill)) usesCursorNames.add(ROUTE_KEY);
  }
  const text = readFileSync(join(dir, "SKILL.md"), "utf8");
  const wrap = usesCursorNames.size > 0 && /^# /m.test(text);
  return { usesCursorNames, wrap };
}

const classes = new Map(skills.map((skill) => [skill, classify(skill)]));
const problems = [];
const users = new Map();
for (const [skill, { usesCursorNames, wrap }] of classes) {
  if (usesCursorNames.size > 0 && !wrap) problems.push(`skills/${skill}/SKILL.md uses Cursor names but has no H1`);
  for (const key of usesCursorNames) users.set(key, [...(users.get(key) ?? []), skill]);
  // Cursor runs a skill by its folder name and Claude Code lists it by its frontmatter `name`, so the two must match. The Agent Skills spec limits both to SKILL_NAME.
  const frontmatter = readFileSync(join(SKILLS, skill, "SKILL.md"), "utf8").match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const name = frontmatter.match(/^name:(.*)$/m)?.[1].trim().replace(/^(["'])(.*)\1$/, "$2");
  if (name !== skill) problems.push(`skills/${skill}/SKILL.md has name ${JSON.stringify(name ?? "")}, not its folder name ${skill}`);
  if (!SKILL_NAME.test(skill) || skill.length > 64) problems.push(`skills/${skill} is not lowercase words joined by hyphens, at most 64 characters`);
}
for (const target of TARGETS) {
  const adapter = readFileSync(join(PSTACK, target.adapter), "utf8");
  for (const [key, using] of users) {
    if (!adapter.includes(key)) problems.push(`${target.name} adapter has no row for ${key}, used by ${using.join(", ")}`);
  }
}
for (const problem of problems) console.log(`FAIL ${problem}`);
if (problems.length > 0) process.exit(1);

// The pstack-relative path that a relative link in `from` points at, if that path exists.
function resolve(from, href) {
  const target = href.replace(/[#?].*/, "");
  if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target)) return undefined;
  const path = posix.join(posix.dirname(from), target).replace(/\/$/, "");
  return existsSync(join(PSTACK, path)) ? path : undefined;
}

function has(files, path) {
  return files.has(path) || [...files.keys()].some((key) => key.startsWith(`${path}/`));
}

function antigravityTier(model, path) {
  if (model === "auto" || model === "inherit-parent") return "inherit";
  const effort = model.match(/^claude-opus-5-5-(\w+)-fast$/)?.[1]
    ?? model.match(/^(?:claude-fable-5-2|gemini-4-neon)-(\w+)$/)?.[1];
  if (effort === "low") return "flash";
  if (["xhigh", "high", "medium"].includes(effort)) return "pro";
  console.warn(`${path}: unsupported model ${model}, using inherit`);
  return "inherit";
}

function adaptAntigravityAgents(files, adapter) {
  const defaults = { "poteto-agent": "inherit", "comment-sicko": "pro" };
  for (const [path, entry] of files) {
    if (!path.startsWith("agents/") || !path.endsWith(".md")) continue;
    const text = entry.bytes.toString("utf8");
    const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const name = match?.[1].match(/^name: ([a-z0-9-]+)$/m)?.[1];
    if (!Object.hasOwn(defaults, name)) throw new Error(`No Antigravity configuration for ${path}`);
    const fieldsByLine = match[1].split("\n");
    const sourceModel = fieldsByLine.find((line) => line.startsWith("model: "))?.slice(7);
    const frontmatter = fieldsByLine.filter((line) => line !== "is_background: true" && !line.startsWith("model: "));
    if (frontmatter.some((line) => !/^(name|description): .+/.test(line))) {
      throw new Error(`Unsupported Antigravity source frontmatter in ${path}`);
    }
    const fields = [
      ...frontmatter,
      "tools: [view_file, grep_search, replace_file_content, run_command, invoke_subagent]",
      "mainAgent: false",
      "subagent: true",
      `model: ${sourceModel ? antigravityTier(sourceModel, path) : defaults[name]}`,
      "commandExecutionPolicy: sandbox",
    ];
    let body = match[2];
    if (!/^# /m.test(body)) throw new Error(`${path} needs an Antigravity adapter instruction but has no H1`);
    if (name === "poteto-agent") {
      const lookup = /With no path, before any other work, search `~\/\.cursor\/plugins\/`[^\n]+?highest `version`\./;
      if (!lookup.test(body)) throw new Error(`Cursor install lookup changed in ${path}; update the Antigravity bootstrap`);
      body = body.replace(lookup, "With no path, read [the bundled poteto-mode skill](../skills/poteto-mode/SKILL.md), resolving it relative to this agent file.");
    }
    const line = `Before following this prompt, read [the Google Antigravity adapter](../${adapter}). Apply its tool, model, and path mappings throughout this prompt.`;
    entry.bytes = Buffer.from(`---\n${fields.join("\n")}\n---\n${body.replace(/^(# .*)\n+/m, `$1\n\n${line}\n\n`)}`);
  }
}

function render(target) {
  // Skills read the adapter, the guide, and the README locally at runtime.
  const copies = [
    ...walk(SKILLS),
    ...walk(join(PSTACK, "agents")),
    ...walk(join(PSTACK, GUIDE)),
    join(PSTACK, target.adapter),
    join(PSTACK, "README.md"),
  ];
  const files = new Map(copies.map((path) => [relative(PSTACK, path), file(path)]));
  const line =
    `In ${target.name}, read [the ${target.name} adapter](../../${target.adapter}) once per session before you follow this skill. ` +
    `It maps the Cursor names in pstack skills to ${target.name}.`;
  for (const [skill, { wrap }] of classes) {
    const path = `skills/${skill}/SKILL.md`;
    const text = files.get(path).bytes.toString("utf8");
    const instructions = wrap ? [line] : [];
    const frontmatter = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
    if (target.tree === "antigravity" && /^disable-model-invocation: true$/m.test(frontmatter)) {
      instructions.push("Follow this skill only when the user explicitly requests it or another active pstack skill directs you to it. Being listed in the skill catalog is not a request to run it.");
    }
    if (instructions.length > 0) {
      const anchor = /^# /m.test(text) ? /^(# .*)\n+/m : /^(---\n[\s\S]*?\n---)\n*/;
      files.get(path).bytes = Buffer.from(text.replace(anchor, `$1\n\n${instructions.join("\n\n")}\n\n`));
    }
  }
  files.set("LICENSE", file(join(PSTACK, "LICENSE")));
  if (target.tree === "antigravity") {
    const { name, version, description } = JSON.parse(readFileSync(join(PSTACK, "plugin.json"), "utf8"));
    const logo = "assets/logo.png";
    files.set(logo, file(join(PSTACK, logo)));
    files.set("plugin.json", { bytes: Buffer.from(`${JSON.stringify({ name, version, description, logo }, null, 2)}\n`), executable: false });
    adaptAntigravityAgents(files, target.adapter);
  } else {
    for (const manifest of ["plugin.json", ".claude-plugin/plugin.json"]) files.set(manifest, file(join(PSTACK, "plugin.json")));
  }
  for (const [path, entry] of files) {
    if (!path.endsWith(".md")) continue;
    const text = entry.bytes.toString("utf8").replace(LINK, (link, href) => {
      const target = resolve(path, href);
      if (!target || target.split("/")[0] === ".." || has(files, target)) return link;
      const kind = statSync(join(PSTACK, target)).isDirectory() ? "tree" : "blob";
      return `](${GITHUB}/${kind}/main/pstack/${target}${href.slice(href.search(/[#?]|$/))})`;
    });
    entry.bytes = Buffer.from(text);
  }
  return files;
}

// Each harness installs only its tree, so relative links must resolve inside it.
// Links to pstack files that the tree leaves out already point at GitHub, so a failure here is a link that leaves pstack/.
const rendered = new Map([["README.md", { bytes: Buffer.from(README), executable: false }]]);
const dangling = [];
for (const target of TARGETS) {
  const files = render(target);
  for (const [path, entry] of files) {
    rendered.set(`${target.tree}/${path}`, entry);
    if (!path.endsWith(".md")) continue;
    for (const [, href] of entry.bytes.toString("utf8").matchAll(LINK)) {
      const destination = resolve(path, href);
      if (destination && !has(files, destination)) dangling.push(`harness/pstack/${target.tree}/${path} links to ${href}, which is not in the tree`);
    }
  }
}
for (const link of dangling) console.log(`FAIL ${link}`);
if (dangling.length > 0) process.exit(1);

if (process.argv.includes("--check")) {
  const onDisk = new Map(existsSync(OUT) ? walk(OUT).map((path) => [relative(OUT, path), file(path)]) : []);
  const drifted = [...new Set([...rendered.keys(), ...onDisk.keys()])].sort().filter((path) => {
    const [want, have] = [rendered.get(path), onDisk.get(path)];
    return !want || !have || !want.bytes.equals(have.bytes) || want.executable !== have.executable;
  });
  for (const path of drifted.slice(0, 20)) console.log(`harness/pstack/${path}`);
  if (drifted.length > 0) {
    console.log(`harness/pstack is out of date. Run \`${COMMAND}\` and commit the result.`);
    process.exit(1);
  }
  console.log("harness/pstack is up to date.");
} else {
  rmSync(OUT, { recursive: true, force: true });
  for (const [path, { bytes, executable }] of rendered) {
    mkdirSync(dirname(join(OUT, path)), { recursive: true });
    writeFileSync(join(OUT, path), bytes);
    chmodSync(join(OUT, path), executable ? 0o755 : 0o644);
  }
  const wrapped = [...classes.values()].filter(({ wrap }) => wrap).length;
  console.log(`${skills.length} skills, ${wrapped} SKILL.md files with the adapter line`);
}
