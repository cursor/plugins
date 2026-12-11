---
name: arena
description: "Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it in Antigravity (agy). Use for /arena, 'arena this', or 'throw it in the arena'."
---

# Arena for Antigravity

Use `update_steps` to track phases: Frame, Fan out, Cross-judge, Pick, Graft, Verify.

## Phase A: Frame

1. State the artifact each candidate is producing.
2. Derive the rubric: 3-6 concrete gradeable criteria.
3. Pick runners from `.agents/rules/pstack-models.md` (`arena runners` line, default `pro` and `flash`).
4. Give each candidate its own output location (`Workspace: "branch"` via `invoke_subagent`, or `/tmp/arena-<slug>/candidate-<n>/`).

## Phase B: Fan out

Spawn all N candidates using `invoke_subagent`:
- `TypeName: "self"`
- `Role`: 'Candidate 1 Runner', etc.
- `Workspace`: `"branch"`
- `Model`: candidate model
- `Prompt`: task prompt, rubric, instructions to output artifact and rationale.

## Phase C: Cross-judge

After candidates complete, spawn one read-only cross-judge using `invoke_subagent`:
- `TypeName: "research"`
- `Role`: 'Arena Cross-Judge'
- `Model`: independent model
- `Prompt`: score each candidate by path label against each rubric criterion and recommend a base.

## Phase D: Pick a base

Read every candidate end to end. Score against rubric and compare with cross-judge's recommendation. Pick the base a future maintainer can extend most cleanly.

## Phase E: Graft

Walk losing candidates for features or refinements worth porting into the base. Fold each graft in deliberately.

## Phase F: Verify

Verify the synthesized artifact with tests and linters per the **prove-it-works** principle.

## Outputs

One synthesized artifact with a synthesis note (base chosen, cross-judge verdict, grafts kept, alternatives rejected, verification proof).
