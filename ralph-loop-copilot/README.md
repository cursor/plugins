# Ralph Loop for GitHub Copilot

Ralph Loop runs GitHub Copilot in a self-referential loop, executing iterations against your workspace until a verifiable task is completely finished. It implements the [Ralph Wiggum technique](https://ghuntley.com/ralph/) pioneered by Geoffrey Huntley.

## How it works

With GitHub Copilot, Ralph Loop operates in two modes:
1. **Interactive Agent Skills**: Enables Copilot in VS Code or agent mode to track progress in `.github/ralph/scratchpad.md`, iterate through turns, and complete when `<promise>TEXT</promise>` is emitted.
2. **Automated CLI Runner (`scripts/ralph-copilot.sh`)**: Runs autonomous loop cycles with GitHub CLI (`gh copilot`) or standalone Copilot CLI, generating git checkpoints and stopping when the completion promise is fulfilled or `--max-iterations` is reached.

## Installation

### Agent Plugin / Skills
Copy the plugin to your project:
```bash
# Project level skills
mkdir -p .github/skills/
cp -r ralph-loop-copilot/skills/* .github/skills/
```

Or install the plugin into your agent environment.

## Usage

### Using the CLI runner

```bash
./scripts/ralph-copilot.sh "Build a REST API with tests" \
  --max-iterations 25 \
  --completion-promise "COMPLETE"
```

### In Copilot Chat / Agent Mode

> Start a ralph loop: "Fix all failing lint errors and typecheck errors." --completion-promise "DONE" --max-iterations 15

## Skills

- **`ralph-loop`**: Starts tracking the task loop in `.github/ralph/scratchpad.md`.
- **`cancel-ralph`**: Removes the state file and clears the active loop.
- **`ralph-loop-help`**: Explains Ralph Wiggum loops and Copilot configuration.

## License

MIT
