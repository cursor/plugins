# Ralph Loop for Antigravity (agy)

Ralph Loop runs Antigravity in an autonomous, self-referential loop, feeding the same prompt back after every turn until the task is complete. It implements the [Ralph Wiggum technique](https://ghuntley.com/ralph/) pioneered by Geoffrey Huntley.

## How it works

Two Antigravity lifecycle hooks drive the loop:
1. An `PostInvocation` hook watches agent output for a `<promise>PROMISE_TEXT</promise>` tag matching your completion phrase.
2. A `Stop` hook fires when Antigravity finishes a turn. If the completion promise has not been fulfilled and the iteration limit has not been reached, the stop hook outputs `{"decision": "continue", "reason": "..."}`, feeding the original prompt back with an updated iteration header.

Antigravity inspects its previous edits in the workspace and git history, tests them, iterates, and repeats. The prompt never changes. The code evolves.

## Installation

Add the plugin to your Antigravity project or configuration:

```bash
# Add as a project customization
cp -r ralph-loop-agy .agents/plugins/ralph-loop-agy
```

Or enable it via `plugins.json`:

```json
{
  "plugins": {
    "ralph-loop-agy": { "enabled": true }
  }
}
```

## Quick start

In Antigravity CLI or IDE:

> Start a ralph loop: "Build a REST API for todos. CRUD operations, input validation, tests. Output COMPLETE when done." --completion-promise "COMPLETE" --max-iterations 50

Antigravity will create `.agents/ralph/scratchpad.md`, implement the code, execute tests, diagnose failures, and iterate until the promise `<promise>COMPLETE</promise>` is emitted.

## Skills

- **`ralph-loop`**: Initializes `.agents/ralph/scratchpad.md` and begins the loop.
  - `--max-iterations <N>`: Sets a maximum number of iterations (safety net).
  - `--completion-promise <text>`: Sets the target string that completes the loop.
- **`cancel-ralph`**: Removes the state file and terminates the loop.
- **`ralph-loop-help`**: Explains the technique and provides usage examples.

## License

MIT
