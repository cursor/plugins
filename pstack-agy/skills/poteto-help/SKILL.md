---
name: poteto-help
description: "Explain pstack skills, principles, and workflows in Antigravity (agy). Use when the user asks what pstack is, which skill to use, or needs help with poteto-mode."
---

# Poteto Help for Antigravity

pstack provides rigorous, high-quality engineering workflows and principles for Antigravity (`agy`).

## Core Skills in Antigravity

- **/poteto-mode**: The primary entrypoint. Applies rigorous principles, orchestrates subagents via `invoke_subagent`, and tracks progress with `update_steps`.
- **/setup-pstack**: Configures Antigravity models (`pro`, `flash`, `inherit`) in `.agents/rules/pstack-models.md`.
- **/swarm**: Fans out parallel worker subagents using `invoke_subagent` across independent workspace branches.
- **/arena**: Runs competing implementation candidates and cross-judges them.
- **/how**: Explores codebase runtime architecture using read-only research subagents.
- **/why**: Traces intent, historical motivation, and design constraints.
- **/no-comments**: Audits and strips clutter comments and workaround narratives.
- **/recall**: Reconstructs working context from transcripts and git state.
- **/show-me-your-work**: Audits tool executions, test outputs, and git diffs.

## Principles

The 18 engineering principles (Laziness Protocol, Foundational Thinking, Redesign from First Principles, Attack the Premise, etc.) are available as leaf skills in `skills/principle-*/SKILL.md`.
