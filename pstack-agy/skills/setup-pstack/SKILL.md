---
name: setup-pstack
description: Configure which models pstack uses per role and at what reasoning budget in Antigravity (agy). Detects your available models and writes an always-applied rule that overrides the skill defaults. Use for /setup-pstack, "configure pstack models", "pstack budget", or changing pstack's model choices.
---

# Setup pstack for Antigravity

Write `.agents/rules/pstack-models.md` (or `~/.gemini/rules/pstack-models.md`), setting pstack's model per role in Antigravity.

## Steps

### 1. Detect available models

In Antigravity, subagents run with `Model: "inherit"` (parent model), `"pro"` (high-reasoning, complex work), `"flash"` (fast, everyday tasks), or `"flash_lite"` (lightest, high-volume). If running under a custom endpoint or provider, note available models.

### 2. Load current state

If `.agents/rules/pstack-models.md` (or `~/.gemini/rules/pstack-models.md`) exists, read it and treat its `# budget` line and role values as current choices. Default role mapping:

```markdown
# pstack model configuration for Antigravity.
# defaults: 1
# budget: large (pro)
feature, refactoring: pro
bug-fix: pro
perf-issue: pro
hillclimb: pro
arena runners: pro, flash
arena cross-judge pool: pro, flash
interrogate reviewers: pro, flash
swarm workers: pro
architect: pro
why, how: pro
review: pro
```

### 3. Budget, map, and confirm

**(a) Ask for a budget.** Use `ask_question` tool:
- `large — pro reasoning (Recommended)`
- `medium — flash reasoning`
- `small — flash_lite reasoning`

**(b) Apply it.**
- `large`: sets roles to `pro`
- `medium`: sets roles to `flash`
- `small`: sets roles to `flash_lite`
`inherit` is always valid for running on parent model.

**(c) Show the roles and confirm.** Show the mapped table and confirm via `ask_question` or chat.

### 4. Write the rule

Write `.agents/rules/pstack-models.md` (creating `.agents/rules/` if needed):

```markdown
# pstack model configuration for Antigravity. One line per role.
# `inherit` means the role runs on the parent model.
# defaults: 1
# budget: large (pro)
feature, refactoring: pro
bug-fix: pro
perf-issue: pro
hillclimb: pro
arena runners: pro, flash
arena cross-judge pool: pro, flash
interrogate reviewers: pro, flash
swarm workers: pro
architect: pro
why, how: pro
review: pro
```
