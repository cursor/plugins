---
name: setup-pstack
description: Configure model choices and reasoning levels for pstack in Pi (pi.dev). Writes configuration to .pi/settings.json or AGENTS.md.
---

# Setup pstack for Pi (pi.dev)

Configure provider and model choices for pstack workflows in Pi.

## Steps

### 1. Detect available models

Check configured providers in `~/.pi/agent/settings.json` or run `/model` in Pi TUI to see available models (Anthropic, OpenAI, Google, local Ollama, etc.).

### 2. Choose budget

Prompt the user in terminal:
- `large — Maximum reasoning (e.g. claude-3-7-sonnet with high thinking, o1)`
- `medium — Balanced reasoning (e.g. claude-3-5-sonnet, gpt-4o)`
- `small — Fast execution (e.g. haiku, gpt-4o-mini)`

### 3. Write configuration

Save the model configuration to `.pi/settings.json` or record under `# pstack models` in `AGENTS.md`:

```markdown
# pstack model configuration for Pi
# budget: large
feature, refactoring: claude-3-7-sonnet
bug-fix: claude-3-7-sonnet
arena runners: claude-3-7-sonnet, gpt-4o
swarm workers: claude-3-7-sonnet
review: o1
```
