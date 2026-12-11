// GitLab REST v4 client for gitlab-watch-mr. Fork addition: see README "GitLab (this fork)".
// Zero dependencies: spawns curl so the token travels by stdin header, never argv.
// Works on node >= 14 (no native fetch needed, no TypeScript runtime required).

import { spawn } from "node:child_process";

export class GitlabApiError extends Error {
  constructor(detail, httpCode, retryable) {
    super(detail);
    this.name = "GitlabApiError";
    this.httpCode = httpCode;
    this.retryable = retryable;
  }
}

// "nic/group/project" -> "nic%2Fgroup%2Fproject"; a numeric id passes through.
export function encodeProject(project) {
  const s = String(project);
  return s.includes("/") ? encodeURIComponent(s) : s;
}

export function joinUrl(host, path) {
  return `${host.replace(/\/+$/, "")}/api/v4/${String(path).replace(/^\/+/, "")}`;
}

// The auth header is fed to curl over stdin (`--header @-`), so the token never
// appears in argv (process lists) or in the URL.
export function buildHeaderStdin({ token, hasBody = false }) {
  return `PRIVATE-TOKEN: ${token}\n${hasBody ? "Content-Type: application/json\n" : ""}\n`;
}

// One request. Returns the parsed JSON body on 2xx, throws GitlabApiError otherwise.
export async function glApi({ host, token, path, method = "GET", body, insecure = false, cacert, maxTime = 30 }) {
  if (!host) throw new GitlabApiError("no GitLab host: pass --host or set GITLAB_HOST", 0, false);
  if (!token) throw new GitlabApiError("no token: pass --token-env NAME pointing at a set env var, or set GITLAB_TOKEN", 0, false);
  const url = joinUrl(host, path);
  const args = ["-sS", "--max-time", String(maxTime), "-X", String(method).toUpperCase(), "--header", "@-"];
  if (insecure) args.push("-k");
  if (cacert) args.push("--cacert", cacert);
  if (body !== undefined) args.push("--data-binary", typeof body === "string" ? body : JSON.stringify(body));
  args.push("-w", "\n@@HTTP_CODE:%{http_code}@@", url);

  const child = spawn("curl", args, { stdio: ["pipe", "pipe", "pipe"] });
  const promise = new Promise((resolve, reject) => {
    let out = "";
    let err = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (err += d));
    child.on("error", (e) => reject(new GitlabApiError(`curl spawn failed: ${e.message}`, 0, false)));
    child.on("close", (code) => resolve({ code, out, err }));
  });
  child.stdin.write(buildHeaderStdin({ token, hasBody: body !== undefined }));
  child.stdin.end();
  const { code, out, err } = await promise;

  const m = out.match(/\n@@HTTP_CODE:(\d+)@@\s*$/);
  const httpCode = m ? Number(m[1]) : 0;
  const bodyText = m ? out.slice(0, m.index) : out;
  if (code !== 0 && httpCode === 0) {
    const hint =
      code === 60
        ? " — SSL certificate untrusted: pass --insecure, or --cacert <gitlab-ca.pem>, or install the GitLab CA into the system trust"
        : "";
    throw new GitlabApiError(`curl exit ${code}${hint}: ${err.trim().slice(0, 200)}`, 0, false);
  }
  let json;
  try {
    json = bodyText.trim() ? JSON.parse(bodyText) : null;
  } catch {
    json = bodyText;
  }
  if (httpCode >= 200 && httpCode < 300) return json;
  const msg =
    json && typeof json === "object"
      ? typeof json.message === "string"
        ? json.message
        : JSON.stringify(json)
      : String(bodyText).slice(0, 200);
  throw new GitlabApiError(`GitLab API ${httpCode} on ${method} ${path}: ${msg}`, httpCode, httpCode >= 500 || httpCode === 429);
}

export async function fetchMr(g, project, iid) {
  return glApi({ ...g, path: `projects/${encodeProject(project)}/merge_requests/${iid}` });
}

export async function fetchDiscussions(g, project, iid) {
  return glApi({ ...g, path: `projects/${encodeProject(project)}/merge_requests/${iid}/discussions?per_page=100` });
}

// Approvals endpoint 403/404s when the feature is off or unlicensed; treat as none.
export async function fetchApprovals(g, project, iid) {
  try {
    return await glApi({ ...g, path: `projects/${encodeProject(project)}/merge_requests/${iid}/approvals` });
  } catch (e) {
    if (e instanceof GitlabApiError && (e.httpCode === 403 || e.httpCode === 404)) return null;
    throw e;
  }
}
