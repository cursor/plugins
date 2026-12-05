---
name: ralph-loop-help
description: Explain the Ralph Loop plugin for Antigravity (agy), how it works, and available skills. Use when the user asks for help with ralph loop in agy, wants to understand the technique, or needs usage examples.
---

# Ralph Loop Help for Antigravity

## Trigger

The user asks what Ralph Loop is, how it works in Antigravity (`agy`), or needs usage guidance.

## What to Explain

### What is Ralph Loop in Antigravity?

Ralph Loop implements the Ralph Wiggum technique — an iterative development methodology based on continuous self-referential AI loops, pioneered by Geoffrey Huntley.

Core concept: the same prompt is fed to the Antigravity agent repeatedly across turns. The "self-referential" aspect comes from the agent observing its own previous code edits, test results, and git history in the workspace.

Each iteration:
1. The agent receives the original prompt with iteration header
2. Works on the task, editing code and running tests
3. Attempts to finish the turn
4. Antigravity's lifecycle `Stop` hook intercepts termination and returns `decision: "continue"` with the original prompt
5. The agent inspects its previous changes in the filesystem
6. Iteratively refines until the completion promise is fulfilled or max iterations are reached

### Starting a Ralph Loop

Ask Antigravity:

```
Start a ralph loop: "Build a REST API for todos" --max-iterations 20 --completion-promise "COMPLETE"
```

Options:
- `--max-iterations N` — max iterations before auto-stop (safety ceiling)
- `--completion-promise "TEXT"` — phrase to signal task completion

State is tracked in `.agents/ralph/scratchpad.md`.

### Cancelling a Ralph Loop

Say "Cancel ralph loop" or invoke `/cancel-ralph`. Antigravity removes `.agents/ralph/` and clears active loop state.

### Completion Promises

When a completion promise is set, output:

```
<promise>COMPLETE</promise>
```

ONLY when the promise statement is completely true. The `PostInvocation` and `Stop` hooks detect this tag and allow the agent session to end gracefully.

### When to Use Ralph

**Ideal for:**
- Test-driven development (TDD) loops where tests provide automated verification
- Refactoring large subsystems with test coverage
- Migration or parity tasks with deterministic benchmarks

## Output

Present clear, concise guidance tailored to the user's inquiry.
