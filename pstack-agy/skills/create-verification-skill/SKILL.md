---
name: create-verification-skill
description: "Create a project-specific verification skill at .agents/skills/verify-<area>/SKILL.md that encodes fast, reproducible tests and sanity checks for Antigravity (agy)."
---

# Create Verification Skill for Antigravity

Create a dedicated verification skill for an area of the codebase under `.agents/skills/verify-<area>/SKILL.md`.

## Steps

1. Identify the verification target: specific package, service, or integration.
2. Determine the fast automated checks: unit tests, linter commands, typechecks, or integration scripts.
3. Write the skill at `.agents/skills/verify-<area>/SKILL.md`:
   ```markdown
   ---
   name: verify-<area>
   description: Fast verification procedure and sanity check for <area>.
   ---

   # Verify <area>

   ## Steps
   1. Run `<test command>`
   2. Run `<lint/typecheck command>`
   3. Check exit codes and report failures.
   ```
4. Confirm the skill is saved and callable by Antigravity.
