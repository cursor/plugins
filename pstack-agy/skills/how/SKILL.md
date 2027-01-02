---
name: how
description: "Use for \"how does X work\", code walkthroughs before changing something, and placement / ownership / layering questions in Antigravity (agy). Explains subsystem architecture and runtime flow."
---

# How for Antigravity

Explore the codebase to answer "how does X work?" questions.

If the scope is ambiguous, state your interpretation and explore.

## 1. Explain

Spawn a read-only research subagent with `invoke_subagent`:
- `TypeName: "research"`
- `Role`: 'Architecture Explorer'
- `Prompt`:
  > You are writing an architectural explanation for a senior engineer. Explore the codebase using read-only tools and write an explanation that a senior engineer unfamiliar with this area could read and walk away with a solid mental model. Explain runtime flow, component boundaries, and key data structures.

## 2. Present

Present the subagent's output with concise markdown and clickable file links. Light edits for clarity are fine.
