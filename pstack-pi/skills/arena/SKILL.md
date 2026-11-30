---
name: arena
description: "Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it in Pi (pi.dev)."
---

# Arena for Pi (pi.dev)

Track phases in terminal: Frame, Fan out, Cross-judge, Pick, Graft, Verify.

## Phase A: Frame
1. Define the artifact and 3-6 gradeable criteria.
2. Provide isolated output directories (e.g. `/tmp/arena-<slug>/candidate-<n>/` or git worktrees).

## Phase B: Fan out
Run candidate implementations. Each produces its artifact and design rationale.

## Phase C: Cross-judge
Score candidates against the rubric. Prefer comparing with an alternative model provider.

## Phase D: Pick a base
Select the cleanest, most maintainable implementation base.

## Phase E: Graft
Incorporate the best 1-2 components from alternative candidates into the base.

## Phase F: Verify
Run `bash` tests and linters to prove the synthesized artifact works cleanly.
