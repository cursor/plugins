---
name: swarm
description: "Fan out N parallel workers, drain them, and return one consolidated report in GitHub Copilot. Use for /swarm, 'swarm this', or parallel coverage."
---

# Swarm for GitHub Copilot

## Start

Maintain a clear phase checklist in chat:
1. Frame
2. Fan out
3. Aggregate
4. Report

## Phase A: Frame

1. State the done predicate and the expected report/artifact.
2. Partition into slices or race N workers on identical briefs.
3. Isolate each worker's workspace using separate git branches or worktrees (`git worktree add`).

## Phase B: Fan out

Dispatch work across workers/threads. Each brief includes:
- Clear goal, target slice or race arm.
- Steps to verify via local tests.
- Reporting contract: `PASS`, `ISSUES`, or `BLOCKED` with evidence.

## Phase C: Aggregate

Drain worker outputs, verify that tests were executed, and synthesize findings into one cohesive summary.

## Phase D: Report

Output a clean Markdown report with a results table, verified diffs, and recommended merge order.
