---
name: ralph-loop-help
description: Explain the Ralph Loop plugin for Claude Code, how it works, and available skills. Use when the user asks for help with ralph loop in Claude Code, wants to understand the technique, or needs usage examples.
---

# Ralph Loop Help for Claude Code

## Trigger

The user asks what Ralph Loop is, how it works in Claude Code, or needs usage guidance.

## What to Explain

### What is Ralph Loop in Claude Code?

Ralph Loop implements the Ralph Wiggum technique — an iterative development methodology based on continuous self-referential AI loops, pioneered by Geoffrey Huntley.

Core concept: the same prompt is continuously fed back to Claude Code across turns. The agent sees its own previous edits in the workspace and git history, rather than accumulating bloated context.

Each iteration:
1. Claude receives the task prompt with the iteration header
2. Works on the task, modifying files and executing bash commands / tests
3. Claude attempts to finish the turn
4. Claude Code's `Stop` hook intercepts the stop, outputs `{"decision": "block", "reason": "..."}`, and keeps Claude iterating with the original prompt
5. Claude inspects its prior changes in the files
6. Repeats until `<promise>TEXT</promise>` is emitted or max iterations are reached

### Starting a Ralph Loop in Claude Code

Tell Claude:

```
Start a ralph loop: "Build a REST API for todos" --max-iterations 20 --completion-promise "COMPLETE"
```

In Claude Code, skills may also be invoked with the plugin prefix:
`/ralph-loop-claude:ralph-loop` or `/ralph-loop`

### Cancelling a Ralph Loop

Say "Cancel ralph loop" or invoke `/cancel-ralph`. Claude will delete `.claude/ralph` and stop the loop.

### Completion Promises

When ready to finish:
```
<promise>COMPLETE</promise>
```
Only emit this when the statement is completely true.

## Output

Clear and concise usage guidance for Claude Code.
