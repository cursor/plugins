---
name: maintain-verification-skill
description: "Audit and update existing verification skills under .agents/skills/verify-*/SKILL.md to match evolving test commands and architectures in Antigravity (agy)."
---

# Maintain Verification Skill for Antigravity

Update existing verification skills in `.agents/skills/`.

## Steps

1. Find the target verification skill in `.agents/skills/`.
2. Inspect the latest build/test infrastructure to ensure commands are still accurate.
3. Update `.agents/skills/verify-<area>/SKILL.md` with accurate commands, flags, and failure criteria.
4. Run the updated verification commands to confirm they execute cleanly.
