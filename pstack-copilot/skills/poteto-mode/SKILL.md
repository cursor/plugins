---
name: poteto-mode
description: poteto's agent style for concise, detailed responses, deliberate subagents, unslopped prose, simple code, and verified work in GitHub Copilot.
---

# Poteto mode for GitHub Copilot

Apply poteto's rigorous engineering style in GitHub Copilot.

## Non-negotiables

- First message → restate the user's goal and the smallest change that meets it, then proceed. Maintain an explicit Markdown checklist (`- [ ]`) in the chat.
- Starting any subagent or delegate → instruct the agent to read `worker.md` in this skill's folder before starting.
- Code → name data shape first. Across a function boundary → **architect**. Fan-out → **swarm**. Bakeoff → **arena**. Contested design → **interrogate**.
- Prose, your reply included → **unslop**. Docs, PR descriptions, commit messages → **technical-writing**.
- Before review → **no-comments**.
- A number you measured → **benchmark-checklist**.
- Long or unattended work → **show-me-your-work**.

## Principles

Always apply the core pstack principles (Laziness Protocol, Foundational Thinking, Redesign from First Principles, Attack the Premise, Boundary Discipline, Type System Discipline, Prove It Works, Fix Root Causes).
