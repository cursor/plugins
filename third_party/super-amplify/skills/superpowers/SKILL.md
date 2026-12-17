---
name: superpowers
description: Super Amplify-adapted obra/superpowers software engineering workflow — brainstorming, planning, git worktrees, TDD, systematic debugging, code review, and verification-before-completion paired with Curator company context and Governor preflight gates.
---

# Superpowers for Super Amplify

Adapted from [obra/superpowers](https://github.com/obra/superpowers) (MIT License, commit `522986d`) for coding agents and AI clients connected to **Super Amplify**.

## Combine Superpowers with Curator & Governor

1. **Respect priority order**: Explicit user instructions and repository files (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`) come first, followed by Super Amplify Governor & Curator company policies, followed by the Superpowers engineering workflow.
2. **Pull org context before designing**:
   - Call `context.assemble({ objective, taskType })` to retrieve company policies, standards, architecture decisions, and coding guidance.
   - Call `curator.skills.get({ name: "superpowers", reference: "<slug>" })` or `curator.icm.read({ path: "skills/superpowers/references/<slug>.md" })` for any phase playbook.
3. **Verify against standards & governance before shipping**:
   - Call `curator.agent.standards_reviewer` on significant diffs.
   - Call `governor.agent.preflight` before destructive operations, migrations, deploys, or external side effects.

## Core Iron Laws

- **Brainstorming & Planning**: For new features or multi-file refactors, inspect the codebase first, ask concise clarifying questions one at a time, compare 2–3 approaches, and plan bite-sized verifiable tasks before editing code.
- **Test-Driven Development (TDD)**: No production code without a failing test first (Red → verify failure for the right reason → Green → verify pass → Refactor).
- **Systematic Debugging**: No fixes without root-cause investigation first. Reproduce reliably, trace to the source, test one hypothesis at a time, add a failing regression test, and stop after 3 failed fix attempts to question the architecture.
- **Verification Before Completion**: No completion claims without fresh verification evidence (build, typecheck, lint, tests run *after* the final edit with inspected output and exit codes).
- **Technical Review Rigor**: Verify code review feedback technically before applying changes; push back with evidence when a suggestion breaks contracts or violates YAGNI.

## On-Demand Playbooks (`curator.skills.get`)

Load any of the 15 adapted playbooks via `curator.skills.get({ name: "superpowers", reference: "<slug>" })`:
`superamplify-tools`, `brainstorming`, `writing-plans`, `using-git-worktrees`, `executing-plans`, `subagent-driven-development`, `dispatching-parallel-agents`, `test-driven-development`, `systematic-debugging`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`, `finishing-a-development-branch`, `writing-skills`, `diagnosing-superpowers`.
