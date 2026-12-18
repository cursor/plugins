---
name: ralph-loop-help
description: Explain the Ralph Loop plugin for GitHub Copilot, how it works, and available skills. Use when the user asks for help with ralph loop in Copilot, wants to understand the technique, or needs usage examples.
---

# Ralph Loop Help for GitHub Copilot

## Trigger

The user asks what Ralph Loop is, how it works with GitHub Copilot, or needs usage guidance.

## What to Explain

### What is Ralph Loop with GitHub Copilot?

Ralph Loop implements the Ralph Wiggum technique — an iterative development methodology based on continuous AI loops, pioneered by Geoffrey Huntley.

Core concept: the same prompt is continuously fed to GitHub Copilot. Instead of one massive conversational context that suffers from context degradation, fresh iterations operate against the repository. The agent sees its previous edits through git history and file changes.

### Running with GitHub Copilot

#### Option 1: Standalone CLI Loop
Use the included runner script to automate tasks via `gh copilot` / Copilot CLI:

```bash
./scripts/ralph-copilot.sh "Build a REST API for todos" --max-iterations 20 --completion-promise "COMPLETE"
```

#### Option 2: Copilot Agent Mode / Skills
Inside a Copilot workspace or IDE chat:

```
Start a ralph loop: "Refactor database migrations and verify tests pass" --completion-promise "DONE"
```

### Options
- `--max-iterations N`: Maximum loop iterations (default: 20)
- `--completion-promise "TEXT"`: Target string inside `<promise>...</promise>` to signal completion
- `--no-commit`: Prevent automatic git checkpoints between iterations

### Completion Promises
To cleanly finish, the agent outputs:
```
<promise>COMPLETE</promise>
```

## Output

Clear and actionable guidance for the user's Copilot workflow.
