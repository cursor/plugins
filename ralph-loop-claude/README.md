# Ralph Loop for Claude Code

Ralph Loop runs Claude Code in a self-referential loop, feeding the same prompt back after every turn until the task is complete. It implements the [Ralph Wiggum technique](https://ghuntley.com/ralph/) pioneered by Geoffrey Huntley.

## How it works

Two hooks drive the loop in Claude Code:
1. An `afterAgentResponse` / response-capture hook monitors assistant responses for a `<promise>PROMISE_TEXT</promise>` tag matching your completion criteria.
2. A `Stop` hook intercepts turn completion. If the completion promise hasn't been fulfilled and `--max-iterations` hasn't been reached, the stop hook outputs `{"decision": "block", "reason": "..."}`, compelling Claude Code to continue working with the original prompt.

Claude Code sees its own previous edits in the workspace and git history, tests them, iterates, and self-corrects until done.

## Installation

In Claude Code:

```bash
/plugin marketplace add cursor/plugins
/plugin install ralph-loop-claude@cursor-plugins
```

Or copy `ralph-loop-claude` into your `.claude/plugins/` directory.

## Quick start

In Claude Code:

> Start a ralph loop: "Build a REST API for todos. CRUD operations, input validation, tests. Output COMPLETE when done." --completion-promise "COMPLETE" --max-iterations 25

## Skills

- **`ralph-loop`** (or `/ralph-loop-claude:ralph-loop`): Initializes `.claude/ralph/scratchpad.md` and begins the loop.
- **`cancel-ralph`** (or `/ralph-loop-claude:cancel-ralph`): Cancels the active loop.
- **`ralph-loop-help`**: Explains the technique and options.

## License

MIT
