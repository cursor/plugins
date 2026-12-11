// Verdict derivation for a GitLab merge request. Pure, no I/O: mirrors the
// forge-agnostic policy layer of watch-pr (types/policy) with GitLab concepts:
// head_pipeline <-> CI checks, detailed_merge_status <-> mergeability,
// discussions <-> review threads, approvals <-> approvals.

const RUNNING_PIPELINE = new Set(["created", "waiting_for_resource", "preparing", "pending", "running"]);
const FAILED_PIPELINE = new Set(["failed", "canceled"]);

// detailed_merge_status values that are fine or already covered by other blockers.
const DETAILED_OK = new Set([
  "mergeable",
  "ci_still_running",
  "ci_must_pass",
  "ci_status_preparing",
  "discussions_not_resolved",
  "draft_status",
]);

export function unresolvedDiscussionCount(discussions) {
  if (!Array.isArray(discussions)) return null;
  let n = 0;
  for (const d of discussions) {
    const notes = Array.isArray(d.notes) ? d.notes : [];
    const resolvable = notes.some((note) => note && note.resolvable);
    if (!resolvable) continue;
    const resolved =
      d.resolved !== undefined ? d.resolved : notes.every((note) => !note.resolvable || note.resolved);
    if (!resolved) n += 1;
  }
  return n;
}

// kinds: LANDED (merged) / CLOSED / READY / WAITING / BLOCKED.
// BLOCKED carries blockers: [{code, detail}]; WAITING carries reason; READY carries unresolved count.
export function deriveVerdict({ mr, discussions, approvals }) {
  if (!mr) return { kind: "BLOCKED", blockers: [{ code: "no-data", detail: "no merge request data" }] };
  if (mr.state === "merged") return { kind: "LANDED", reason: "merged" };
  if (mr.state === "closed") return { kind: "CLOSED", reason: "closed" };
  if (mr.state !== "opened") return { kind: "WAITING", reason: `state=${mr.state}` };

  const byCode = new Map();
  const push = (code, detail) => {
    if (!byCode.has(code)) byCode.set(code, { code, detail });
  };

  if (mr.draft) push("draft", "MR is a draft");

  const detailed = typeof mr.detailed_merge_status === "string" ? mr.detailed_merge_status : "";
  const legacy = typeof mr.merge_status === "string" ? mr.merge_status : "";
  if (/conflict/i.test(detailed) || legacy === "cannot_be_merged") {
    push("conflicts", detailed || legacy);
  }
  if (mr.blocking_discussions_resolved === false || detailed === "discussions_not_resolved") {
    push("discussions", "blocking discussions unresolved");
  }
  if (approvals && approvals.approvals_required > 0 && approvals.approved !== true) {
    push("approvals", `approvals missing (left=${approvals.approvals_left ?? "?"})`);
  }
  if (detailed && !DETAILED_OK.has(detailed) && !/conflict/i.test(detailed)) {
    // external_status_checks, encrypted_data, and anything new GitLab adds.
    push("detailed_status", detailed);
  }

  const pipeline = mr.head_pipeline ?? mr.pipeline ?? null;
  if (pipeline && FAILED_PIPELINE.has(pipeline.status)) {
    push("ci", `pipeline ${pipeline.status}`);
  }

  if (byCode.size > 0) return { kind: "BLOCKED", blockers: [...byCode.values()] };
  if (pipeline && RUNNING_PIPELINE.has(pipeline.status)) {
    return { kind: "WAITING", reason: `pipeline ${pipeline.status}` };
  }
  const unresolved = unresolvedDiscussionCount(discussions);
  return unresolved > 0 ? { kind: "READY", unresolved } : { kind: "READY", unresolved: 0 };
}

export const TERMINAL_KINDS = new Set(["LANDED", "CLOSED"]);
