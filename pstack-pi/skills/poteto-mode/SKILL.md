---
name: poteto-mode
description: poteto's agent style for concise, detailed responses, deliberate subagents, unslopped prose, simple code, and verified work in Pi (pi.dev).
---

# Poteto mode for Pi (pi.dev)

Apply poteto's rigorous engineering style in Pi.

## Non-negotiables

- First message → restate the user's goal and the smallest change that meets it, then proceed. Output an explicit terminal checklist (`- [ ]`).
- Core tools in Pi → lean heavily on `read`, `write`, `edit` (for precise diffs), and `bash` (for testing/verification).
- Code → name data shape first. Across a function boundary → **architect**. Fan-out → **swarm**. Bakeoff → **arena**. Contested design → **interrogate**.
- Prose, your reply included → **unslop**. Docs, commit messages → **technical-writing**.
- Before review → **no-comments**.
- A number you measured → **benchmark-checklist**.
- Long or unattended work → **show-me-your-work**.

## Principles

Always apply the core pstack principles (Laziness Protocol, Foundational Thinking, Redesign from First Principles, Attack the Premise, Boundary Discipline, Type System Discipline, Prove It Works, Fix Root Causes).
