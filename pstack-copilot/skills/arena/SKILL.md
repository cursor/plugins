---
name: arena
description: "Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it in GitHub Copilot."
---

# Arena for GitHub Copilot

Maintain a phase checklist in chat: Frame, Fan out, Cross-judge, Pick, Graft, Verify.

## Phase A: Frame
1. Define the target artifact and 3-6 gradeable rubric criteria.
2. Provide isolated output directories (e.g. `/tmp/arena-<slug>/candidate-<n>/` or git branches).

## Phase B: Fan out
Run candidate implementations with the shared rubric and grounding. Each candidate outputs its artifact and design rationale.

## Phase C: Cross-judge
Score each candidate against the rubric criteria. Prefer an alternate model (e.g. GPT-4o if candidates were generated with Claude, or vice versa).

## Phase D: Pick a base
Select the base that best balances architectural invariants, clean boundaries, and future maintainability.

## Phase E: Graft
Identify the strongest 1-2 components from losing candidates and deliberately integrate them into the base.

## Phase F: Verify
Run the test suite and typechecks to prove the synthesized artifact works cleanly.
