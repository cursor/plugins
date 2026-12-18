---
name: ralph-loop-help
description: Explain the Ralph Loop plugin for Pi (pi.dev), how it works, and available skills. Use when the user asks for help with ralph loop in Pi, wants to understand the technique, or needs usage examples.
---

# Ralph Loop Help for Pi (pi.dev)

## Trigger

The user asks what Ralph Loop is, how it works in Pi (`pi.dev`), or needs usage guidance.

## What to Explain

### What is Ralph Loop in Pi?

Ralph Loop brings Geoffrey Huntley's Ralph Wiggum technique to Mario Zechner's minimalist agent harness **Pi** (`pi.dev`).

In Pi, minimal system prompts and basic tools (`read`, `write`, `edit`, `bash`) shine when paired with self-referential loops:
1. Pi is given the task prompt with iteration header
2. Pi inspects files, runs tests with `bash`, makes edits with `edit`
3. Upon turn/agent completion, the Ralph extension or runner script intercepts the completion
4. If `<promise>TEXT</promise>` is not output and max iterations are not reached, the loop feeds the original prompt back
5. Pi views previous changes through workspace files and git logs, and iterates

### Ways to Run in Pi

#### 1. Interactive Slash Command (TUI)
Inside Pi, use the extension command:
```
/ralph "Implement unit tests and make them pass" --max 20 --completion-promise "ALL PASSING"
```
To cancel:
```
/cancel-ralph
```

#### 2. Standalone Runner Script
```bash
./scripts/ralph-pi.sh "Build feature" --max-iterations 20 --completion-promise "DONE"
```

## Output

Concise, practical guidance for Pi developers.
