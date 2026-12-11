// Human-readable rendering for gitlab-watch-mr.

export function renderVerdict(verdict, { mr, approvals }) {
  const pipeline = mr.head_pipeline ?? mr.pipeline ?? null;
  const bits = [`state:${mr.state}`];
  if (pipeline) bits.push(`pipeline:${pipeline.status}`);
  if (approvals) {
    bits.push(
      approvals.approved === true
        ? "approvals:ok"
        : `approvals:left=${approvals.approvals_left ?? approvals.approvals_required ?? "?"}`
    );
  }
  if (verdict.unresolved != null) bits.push(`unresolved-discussions:${verdict.unresolved}`);
  let line = `[${verdict.kind}] !${mr.iid} ${mr.title} (${mr.source_branch} → ${mr.target_branch})\n  ${bits.join(" | ")}`;
  if (verdict.kind === "BLOCKED") {
    line += `\n  blockers: ${verdict.blockers.map((b) => `${b.code}(${b.detail})`).join(", ")}`;
  }
  if (verdict.kind === "WAITING") line += `\n  waiting: ${verdict.reason}`;
  return line;
}

export function renderJson({ verdict, mr, approvals }) {
  const pipeline = mr.head_pipeline ?? mr.pipeline ?? null;
  return JSON.stringify({
    kind: verdict.kind,
    reason: verdict.reason ?? null,
    blockers: verdict.blockers ?? null,
    unresolved: verdict.unresolved ?? null,
    project_id: mr.project_id,
    iid: mr.iid,
    title: mr.title,
    state: mr.state,
    source_branch: mr.source_branch,
    target_branch: mr.target_branch,
    pipeline: pipeline ? pipeline.status : null,
    approved: approvals ? approvals.approved ?? null : null,
  });
}
