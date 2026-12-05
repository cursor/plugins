---
name: reflect
description: "Review recent interactions, failures, or user corrections and persist high-signal lessons into .agents/skills/ or .agents/rules/ in Antigravity (agy)."
---

# Reflect for Antigravity

Turn runtime lessons and user corrections into permanent rules or skills.

## Steps

1. Identify the friction point, mistake, or user correction from the session.
2. Determine the right persistence location:
   - For codebase patterns and constraints: `.agents/rules/AGENTS.md` (or `.agents/rules/*.md`).
   - For multi-step operational runbooks: `.agents/skills/<name>/SKILL.md`.
3. Draft clear, concise, actionable guidelines. Avoid vague prose.
4. Save the file and confirm to the user that future Antigravity sessions will load the guidance.
