---
name: swarm
description: "Fan out N parallel workers, drain them, and return one report in Antigravity (agy). Use for /swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration."
---

# Swarm for Antigravity

## Start

Use `update_steps` to initialize the phase checklist:
1. Frame
2. Fan out
3. Aggregate
4. Report

## Phase A: Frame

1. State the done predicate and the artifact or report the swarm must return.
2. Choose the shape: partition into slices, race N workers on identical briefs, or mix both. Declare selection rule (`first pass`, `rank all`, or `best-of`).
3. Pick the worker model from `.agents/rules/pstack-models.md` (`swarm workers` line, default `pro` or `inherit`).
4. Give each worker an isolated workspace (`Workspace: "branch"` or `"share"` in `invoke_subagent`, or separate output directories).

## Phase B: Fan out

Spawn all N workers in parallel using `invoke_subagent`:
- `TypeName: "self"`
- `Role`: Specific worker role (e.g., 'Slice-A Verifier')
- `Workspace`: `"branch"` (for independent git branch work) or `"inherit"` (for read-only inspection)
- `Model`: selected model (`"pro"`, `"flash"`, or `"inherit"`)
- `Prompt`: Self-contained brief including goal, scope, verification steps, and reporting format (`PASS`, `ISSUES`, `BLOCKED`).

Subagents run in background and notify the parent upon completion.

## Phase C: Aggregate

When subagents send completion messages:
- Collect and verify terminal results.
- Drop incomplete results and respawn once if needed.
- For a race, apply selection rule. Do not dump raw worker logs.

## Phase D: Report

Use `update_steps` to mark all phases complete and output a consolidated report with result table, issue summaries, and next actions.
