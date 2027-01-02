#!/bin/bash

# Ralph Loop runner for GitHub Copilot.
# Runs Copilot in an iterative loop, feeding the same prompt until task completion.
#
# Usage:
#   ./scripts/ralph-copilot.sh "Your task prompt" --max-iterations 20 --completion-promise "COMPLETE"

set -euo pipefail

PROMPT=""
MAX_ITERATIONS=20
COMPLETION_PROMISE=""
AUTO_COMMIT=true
PROJECT_DIR="${COPILOT_PROJECT_DIR:-.}"
RALPH_DIR="$PROJECT_DIR/.github/ralph"
STATE_FILE="$RALPH_DIR/scratchpad.md"
DONE_FLAG="$RALPH_DIR/done"

# Parse arguments
while [[ $# -gt 0 ]]; do
  case "$1" in
    --max-iterations)
      MAX_ITERATIONS="$2"
      shift 2
      ;;
    --completion-promise)
      COMPLETION_PROMISE="$2"
      shift 2
      ;;
    --no-commit)
      AUTO_COMMIT=false
      shift
      ;;
    --prompt)
      PROMPT="$2"
      shift 2
      ;;
    -h|--help)
      echo "Usage: $0 [options] \"<prompt>\""
      echo ""
      echo "Options:"
      echo "  --max-iterations <N>      Max iterations before stopping (default: 20, 0 for unlimited)"
      echo "  --completion-promise <str> Completion text expected inside <promise>...</promise>"
      echo "  --no-commit               Do not git commit between iterations"
      echo "  --prompt <str>            Task prompt text"
      exit 0
      ;;
    *)
      if [[ -z "$PROMPT" ]]; then
        PROMPT="$1"
      else
        PROMPT="$PROMPT $1"
      fi
      shift
      ;;
  esac
done

if [[ -z "$PROMPT" ]]; then
  echo "Error: prompt is required." >&2
  echo "Usage: $0 \"Your prompt here\" --max-iterations 20 --completion-promise \"COMPLETE\"" >&2
  exit 1
fi

mkdir -p "$RALPH_DIR"

# Write initial state
cat <<EOF > "$STATE_FILE"
---
iteration: 1
max_iterations: $MAX_ITERATIONS
completion_promise: "${COMPLETION_PROMISE:-null}"
---

$PROMPT
EOF

rm -f "$DONE_FLAG"

echo "=========================================="
echo " Starting Ralph Loop for GitHub Copilot"
echo " Prompt: $PROMPT"
echo " Max Iterations: $MAX_ITERATIONS"
echo " Completion Promise: ${COMPLETION_PROMISE:-none}"
echo " State File: $STATE_FILE"
echo "=========================================="

ITERATION=1

# Locate copilot executable (gh copilot, copilot CLI, or npx @github/copilot)
COPILOT_BIN=""
if command -v copilot >/dev/null 2>&1; then
  COPILOT_BIN="copilot"
elif command -v gh >/dev/null 2>&1 && gh copilot --help >/dev/null 2>&1; then
  COPILOT_BIN="gh copilot"
fi

while true; do
  echo ""
  echo ">>> [Ralph Loop - Iteration $ITERATION" $( [[ $MAX_ITERATIONS -gt 0 ]] && echo "of $MAX_ITERATIONS" ) "] <<<"

  # Build prompt with header
  if [[ -n "$COMPLETION_PROMISE" ]] && [[ "$COMPLETION_PROMISE" != "null" ]]; then
    ITERATION_PROMPT="[Ralph loop iteration $ITERATION. To complete: output <promise>$COMPLETION_PROMISE</promise> ONLY when genuinely true.]

$PROMPT"
  else
    ITERATION_PROMPT="[Ralph loop iteration $ITERATION.]

$PROMPT"
  fi

  # Execute Copilot agent turn
  OUTPUT=""
  if [[ -n "$COPILOT_BIN" ]]; then
    # Run Copilot CLI
    OUTPUT=$($COPILOT_BIN suggest "$ITERATION_PROMPT" 2>&1 || true)
    echo "$OUTPUT"
  else
    # Instructions fallback when running interactively inside Copilot agent session
    echo "Iteration $ITERATION active. Execute your task against the workspace."
    echo "When completed, output <promise>${COMPLETION_PROMISE:-COMPLETE}</promise>."
    break
  fi

  # Check for completion promise in output
  if [[ -n "$COMPLETION_PROMISE" ]] && [[ "$COMPLETION_PROMISE" != "null" ]]; then
    PROMISE_MATCH=$(echo "$OUTPUT" | perl -0777 -pe 's/.*?<promise>(.*?)<\/promise>.*/$1/s; s/^\s+|\s+$//g; s/\s+/ /g' 2>/dev/null || echo "")
    if [[ "$PROMISE_MATCH" = "$COMPLETION_PROMISE" ]]; then
      echo ""
      echo "🎉 Ralph loop: Completion promise fulfilled at iteration $ITERATION!"
      touch "$DONE_FLAG"
      rm -rf "$RALPH_DIR"
      exit 0
    fi
  fi

  # Auto-commit intermediate progress if in a git repository
  if [[ "$AUTO_COMMIT" = true ]] && git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    if ! git diff --quiet || ! git diff --cached --quiet; then
      git add -A
      git commit -m "chore(ralph): iteration $ITERATION checkpoint" --quiet || true
      echo "✓ Saved git checkpoint for iteration $ITERATION"
    fi
  fi

  # Check max iterations
  if [[ $MAX_ITERATIONS -gt 0 ]] && [[ $ITERATION -ge $MAX_ITERATIONS ]]; then
    echo "⚠️ Ralph loop: Max iterations ($MAX_ITERATIONS) reached."
    rm -rf "$RALPH_DIR"
    exit 0
  fi

  ITERATION=$((ITERATION + 1))
  sed -i.bak "s/^iteration: .*/iteration: $ITERATION/" "$STATE_FILE" && rm -f "${STATE_FILE}.bak"
done
