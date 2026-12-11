import test from "node:test";
import assert from "node:assert/strict";
import { deriveVerdict, unresolvedDiscussionCount } from "./policy.mjs";

const OPEN = {
  state: "opened",
  draft: false,
  detailed_merge_status: "mergeable",
  merge_status: "can_be_merged",
  blocking_discussions_resolved: true,
};

test("READY when the MR is clean", () => {
  const v = deriveVerdict({ mr: { ...OPEN }, discussions: [], approvals: { approvals_required: 0 } });
  assert.equal(v.kind, "READY");
  assert.equal(v.unresolved, 0);
});

test("LANDED on merged, CLOSED on closed", () => {
  assert.equal(deriveVerdict({ mr: { state: "merged" } }).kind, "LANDED");
  assert.equal(deriveVerdict({ mr: { state: "closed" } }).kind, "CLOSED");
});

test("WAITING on odd state like locked", () => {
  const v = deriveVerdict({ mr: { state: "locked" } });
  assert.equal(v.kind, "WAITING");
  assert.match(v.reason, /state=locked/);
});

test("draft blocks", () => {
  const v = deriveVerdict({ mr: { ...OPEN, draft: true } });
  assert.equal(v.kind, "BLOCKED");
  assert.equal(v.blockers[0].code, "draft");
});

test("failed pipeline blocks, running pipeline waits", () => {
  const failed = deriveVerdict({ mr: { ...OPEN, head_pipeline: { status: "failed" } } });
  assert.equal(failed.kind, "BLOCKED");
  assert.equal(failed.blockers[0].code, "ci");
  const running = deriveVerdict({ mr: { ...OPEN, head_pipeline: { status: "running" } } });
  assert.equal(running.kind, "WAITING");
  assert.match(running.reason, /pipeline running/);
});

test("merge conflicts via detailed_merge_status", () => {
  const v = deriveVerdict({ mr: { ...OPEN, detailed_merge_status: "merge_conflicts" } });
  assert.equal(v.kind, "BLOCKED");
  assert.equal(v.blockers[0].code, "conflicts");
});

test("legacy merge_status cannot_be_merged blocks", () => {
  const v = deriveVerdict({ mr: { ...OPEN, detailed_merge_status: null, merge_status: "cannot_be_merged" } });
  assert.equal(v.kind, "BLOCKED");
  assert.equal(v.blockers[0].code, "conflicts");
});

test("blocking_discussions_resolved false blocks", () => {
  const v = deriveVerdict({ mr: { ...OPEN, blocking_discussions_resolved: false } });
  assert.equal(v.kind, "BLOCKED");
  assert.equal(v.blockers[0].code, "discussions");
});

test("unmet required approvals block", () => {
  const v = deriveVerdict({
    mr: { ...OPEN },
    discussions: [],
    approvals: { approvals_required: 1, approvals_left: 1, approved: false },
  });
  assert.equal(v.kind, "BLOCKED");
  assert.equal(v.blockers[0].code, "approvals");
});

test("unknown detailed_merge_status becomes a blocker", () => {
  const v = deriveVerdict({ mr: { ...OPEN, detailed_merge_status: "external_status_checks" } });
  assert.equal(v.kind, "BLOCKED");
  assert.equal(v.blockers[0].code, "detailed_status");
});

test("READY keeps non-blocking unresolved count", () => {
  const discussions = [
    { resolved: true, notes: [{ resolvable: true, resolved: true }] },
    { resolved: false, notes: [{ resolvable: true, resolved: false }] },
  ];
  const v = deriveVerdict({ mr: { ...OPEN }, discussions, approvals: null });
  assert.equal(v.kind, "READY");
  assert.equal(v.unresolved, 1);
});

test("unresolvedDiscussionCount handles resolvable notes without top-level resolved", () => {
  const discussions = [
    { notes: [{ resolvable: true, resolved: true }] }, // resolved thread
    { notes: [{ resolvable: true, resolved: false }] }, // open thread
    { notes: [{ resolvable: false, resolved: false }] }, // not resolvable: ignored
  ];
  assert.equal(unresolvedDiscussionCount(discussions), 1);
  assert.equal(unresolvedDiscussionCount(null), null);
});
