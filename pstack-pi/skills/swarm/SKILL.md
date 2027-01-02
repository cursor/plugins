---
name: swarm
description: "Fan out N parallel workers, drain them, and return one consolidated report in Pi (pi.dev)."
---

# Swarm for Pi (pi.dev)

## Start

Print the phase checklist in the terminal:
1. Frame
2. Fan out
3. Aggregate
4. Report

## Phase A: Frame

1. Define the done predicate and artifact/report expected.
2. Partition into slices or race N workers.
3. Isolate each worker's workspace using git branches or worktrees (`git worktree add`).

## Phase B: Fan out

Dispatch tasks across worker sessions or background bash processes. Each brief includes:
- Scope and goal.
- Verification commands via `bash`.
- Reporting format: `PASS`, `ISSUES`, or `BLOCKED`.

## Phase C: Aggregate

Drain results, verify test evidence, and summarize findings.

## Phase D: Report

Output a clean terminal report with results table, issue one-liners, and verified diffs.
