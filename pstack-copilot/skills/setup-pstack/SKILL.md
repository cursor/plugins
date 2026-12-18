---
name: setup-pstack
description: Configure model choices and reasoning levels for pstack in GitHub Copilot. Writes a project rule in .github/copilot-instructions.md or .github/rules/pstack-models.md.
---

# Setup pstack for GitHub Copilot

Configure model choices and reasoning budgets for pstack workflows in GitHub Copilot.

## Steps

### 1. Detect available models

Enumerate the Copilot models enabled in your environment (e.g., Claude 3.5 Sonnet, GPT-4o, OpenAI o1/o3-mini, Gemini).

### 2. Choose budget

Prompt the user in chat:
- `large — Maximum reasoning (o1 / Sonnet 3.5 high reasoning)`
- `medium — Balanced reasoning (Sonnet 3.5 / GPT-4o)`
- `small — Fast execution (GPT-4o-mini / Haiku)`

### 3. Write model configuration

Save the configuration to `.github/rules/pstack-models.md` (or append to `.github/copilot-instructions.md`):

```markdown
# pstack model configuration for GitHub Copilot
# budget: large
feature, refactoring: claude-3.5-sonnet
bug-fix: claude-3.5-sonnet
arena runners: claude-3.5-sonnet, gpt-4o
arena cross-judge pool: gpt-4o, claude-3.5-sonnet
swarm workers: claude-3.5-sonnet
architect: claude-3.5-sonnet
review: o1
```
