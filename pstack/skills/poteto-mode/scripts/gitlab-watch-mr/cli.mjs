// gitlab-watch-mr CLI. Fork addition: see README "GitLab (this fork)".
//
// Commands:
//   watch --project <id|path> --mr <iid> [--host URL] [--token-env NAME] [--insecure]
//         [--cacert FILE] [--status-only] [--json] [--watch] [--interval S] [--max-polls N]
//   api <path> [--method M] [--data JSON] [--host URL] [--token-env NAME] [--insecure] [--cacert FILE]
//
// Environment: GITLAB_HOST (default host), GITLAB_TOKEN (default token env name).
// Exit codes: 0 verdict produced, 2 usage error, 3 API error.

import { glApi, fetchMr, fetchDiscussions, fetchApprovals, encodeProject } from "./gitlab.mjs";
import { deriveVerdict, TERMINAL_KINDS } from "./policy.mjs";
import { renderVerdict, renderJson } from "./render.mjs";
import { pathToFileURL } from "node:url";

const USAGE = `usage:
  gitlab-watch-mr watch --project <id|path> --mr <iid> [--host URL] [--token-env NAME]
                        [--insecure] [--cacert FILE] [--status-only] [--json] [--watch]
                        [--interval S] [--max-polls N]
  gitlab-watch-mr api <path> [--project P] [--mr N] [--method M] [--data JSON]
                      [--host URL] [--token-env NAME] [--insecure] [--cacert FILE]

api path placeholders: {project} expands from --project (URL-encoded automatically),
{mr} expands from --mr. A raw path (numeric id, or a pre-encoded path) passes through as-is.

env: GITLAB_HOST (default host), GITLAB_TOKEN (PAT; read_api for status-only, api for writes).
TLS: --insecure skips verification on self-signed hosts; --cacert FILE trusts a specific CA.`;

const FLAG_VALUES = new Map([
  ["--project", "project"],
  ["--mr", "mr"],
  ["--host", "host"],
  ["--token-env", "tokenEnv"],
  ["--interval", "interval"],
  ["--max-polls", "maxPolls"],
  ["--method", "method"],
  ["--data", "data"],
  ["--cacert", "cacert"],
]);

const FLAG_SWITCHES = new Set(["--insecure", "--status-only", "--watch", "--json"]);

export function parseArgs(argv) {
  let cmd = null;
  const opts = {};
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (cmd === null) {
      if (a === "watch" || a === "api") {
        cmd = a;
        continue;
      }
      return { cmd: null, opts, error: `unknown command: ${a}` };
    }
    if (FLAG_VALUES.has(a)) {
      if (i + 1 >= argv.length) return { cmd, opts, error: `${a} needs a value` };
      opts[FLAG_VALUES.get(a)] = argv[++i];
      continue;
    }
    if (FLAG_SWITCHES.has(a)) {
      opts[a.slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = true;
      continue;
    }
    rest.push(a);
  }
  if (cmd === null) return { cmd: null, opts, error: "a command is required: watch | api" };
  if (cmd === "api") opts.path = rest[0] ?? null;
  else if (rest.length > 0) return { cmd, opts, error: `unexpected argument: ${rest[0]}` };
  return { cmd, opts };
}

// Expand {project}/{mr} placeholders in an api path. {project} is URL-encoded;
// a path already written with an encoded or numeric id passes through unchanged.
export function expandApiPath(path, opts = {}) {
  let out = String(path);
  if (opts.project) out = out.replaceAll("{project}", encodeProject(String(opts.project)));
  if (opts.mr !== undefined && opts.mr !== null) out = out.replaceAll("{mr}", String(opts.mr));
  return out;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function resolvedAuth(opts) {
  const tokenEnvName = opts.tokenEnv || "GITLAB_TOKEN";
  return {
    host: opts.host || process.env.GITLAB_HOST,
    token: process.env[tokenEnvName],
    tokenEnvName,
    insecure: Boolean(opts.insecure),
    cacert: opts.cacert,
  };
}

export async function main(argv = process.argv.slice(2)) {
  const { cmd, opts, error } = parseArgs(argv);
  if (error) {
    process.stderr.write(`${USAGE}\nerror: ${error}\n`);
    return 2;
  }
  const g = resolvedAuth(opts);
  if (cmd === "api") {
    if (!opts.path) {
      process.stderr.write(`${USAGE}\nerror: api needs a path\n`);
      return 2;
    }
    try {
      const out = await glApi({
        ...g,
        path: expandApiPath(opts.path, opts),
        method: opts.method || "GET",
        body: opts.data !== undefined ? opts.data : undefined,
      });
      process.stdout.write(`${typeof out === "string" ? out : JSON.stringify(out, null, 2)}\n`);
      return 0;
    } catch (e) {
      process.stderr.write(`error: ${e.message}\n`);
      return 3;
    }
  }

  if (!opts.project || !opts.mr) {
    process.stderr.write(`${USAGE}\nerror: watch needs --project and --mr\n`);
    return 2;
  }

  const pollOnce = async () => {
    const mr = await fetchMr(g, opts.project, opts.mr);
    const discussions = opts.statusOnly ? null : await fetchDiscussions(g, opts.project, opts.mr);
    const approvals = opts.statusOnly ? null : await fetchApprovals(g, opts.project, opts.mr);
    const verdict = deriveVerdict({ mr, discussions, approvals });
    return { verdict, mr, approvals };
  };

  const emit = (result) => {
    process.stdout.write(
      `${opts.json ? renderJson(result) : renderVerdict(result.verdict, result)}\n`
    );
  };

  try {
    let result = await pollOnce();
    emit(result);
    if (opts.watch) {
      const interval = Math.max(2, Number(opts.interval ?? 30));
      const maxPolls = Number(opts.maxPolls ?? 0);
      let polls = 1;
      while (!TERMINAL_KINDS.has(result.verdict.kind) && !(maxPolls > 0 && polls >= maxPolls)) {
        await sleep(interval * 1000);
        result = await pollOnce();
        polls += 1;
        emit(result);
      }
    }
    return 0;
  } catch (e) {
    process.stderr.write(`error: ${e.message}\n`);
    return 3;
  }
}

// Entry guard: run main only when this file is the script node was given
// (the shell shim execs `node cli.mjs`), never when imported by tests.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
  });
}
