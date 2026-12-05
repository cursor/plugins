# Ralph Loop for Pi (pi.dev)

Ralph Loop runs [Pi](https://pi.dev) — Mario Zechner's minimalist terminal coding agent — in an autonomous, self-referential loop until task completion. It implements the [Ralph Wiggum technique](https://ghuntley.com/ralph/) pioneered by Geoffrey Huntley.

## How it works

Pi's "less is more" philosophy (a tiny system prompt and only 4 core tools: `read`, `write`, `edit`, `bash`) is uniquely suited for self-referential iteration. The agent executes against the repository without accumulated context drift, using the filesystem and git history as memory.

This package provides:
1. **Pi Extension (`extensions/ralph-loop.ts`)**: Integrates directly into Pi's lifecycle (`turn_end`, `agent_end`, `agent_before_settle`) and registers the `/ralph` and `/cancel-ralph` slash commands.
2. **CLI Runner (`scripts/ralph-pi.sh`)**: Runs non-interactive print sessions (`pi -p ...`) in a continuous shell loop.
3. **Agent Skills**: Guided skills for starting and cancelling loops.

## Installation

### In Pi
Install via Pi's package manager:

```bash
# Local testing
pi -e ./ralph-loop-pi

# Or register in ~/.pi/agent/settings.json or .pi/settings.json
```

## Quick start

### In Pi TUI
```
/ralph "Build a REST API with tests. Output COMPLETE when done." --max 20 --completion-promise "COMPLETE"
```

### From the terminal
```bash
./scripts/ralph-pi.sh "Build a REST API with tests" --max-iterations 20 --completion-promise "COMPLETE"
```

## Skills

- **`ralph-loop`**: Starts tracking the task loop in `.pi/ralph/scratchpad.md`.
- **`cancel-ralph`**: Removes the state file and clears the active loop.
- **`ralph-loop-help`**: Explains Ralph Wiggum loops in Pi.

## License

MIT
