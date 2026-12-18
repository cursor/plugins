#!/bin/bash

# Ralph Loop runner for Pi (pi.dev) CLI.
# Usage:
#   ./scripts/ralph-pi.sh "Task prompt" --max-iterations 20 --completion-promise "COMPLETE"

set -euo pipefail

PROMPT=""
MAX_ITERATIONS=20
COMPLETION_PROMISE=""
PROJECT_DIR="${PI_PROJECT_DIR:-.}"
RALPH_DIR="$PROJECT_DIR/.pi/ralph"
STATE_FILE="$RALPH_DIR/scratchpad.md"
DONE_FLAG="$RALPH_DIR/done"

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
    --prompt)
      PROMPT="$2"
      shift 2
      ;;
    -h|--help)
      echo "Usage: $0 [options] \"<prompt>\""
      echo ""
      echo "Options:"
      echo "  --max-iterations <N>      Max iterations (default: 20)"
      echo "  --completion-promise <str> Completion text expected inside <promise>...</promise>"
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
  exit 1
fi

mkdir -p "$RALPH_DIR"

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
echo " Starting Ralph Loop for Pi (pi.dev)"
echo " Prompt: $PROMPT"
echo " Max Iterations: $MAX_ITERATIONS"
echo " Completion Promise: ${COMPLETION_PROMISE:-none}"
echo "=========================================="

ITERATION=1

while true; do
  echo ""
  echo ">>> [Pi Ralph Loop - Iteration $ITERATION] <<<"

  if [[ -n "$COMPLETION_PROMISE" ]] && [[ "$COMPLETION_PROMISE" != "null" ]]; then
    ITERATION_PROMPT="[Ralph loop iteration $ITERATION. To complete: output <promise>$COMPLETION_PROMISE</promise> ONLY when genuinely true.]

$PROMPT"
  else
    ITERATION_PROMPT="[Ralph loop iteration $ITERATION.]

$PROMPT"
  fi

  OUTPUT=""
  if command -v pi >/dev/null 2>&1; then
    # Run pi in print / non-interactive mode
    OUTPUT=$(pi -p "$ITERATION_PROMPT" 2>&1 || true)
    echo "$OUTPUT"
  else
    echo "Pi CLI not detected in PATH. Please run in interactive Pi terminal using /ralph or install pi via npm."
    break
  fi

  if [[ -n "$COMPLETION_PROMISE" ]] && [[ "$COMPLETION_PROMISE" != "null" ]]; then
    PROMISE_MATCH=$(echo "$OUTPUT" | perl -0777 -pe 's/.*?<promise>(.*?)<\/promise>.*/$1/s; s/^\s+|\s+$//g; s/\s+/ /g' 2>/dev/null || echo "")
    if [[ "$PROMISE_MATCH" = "$COMPLETION_PROMISE" ]]; then
      echo ""
      echo "🎉 Ralph loop: Completion promise fulfilled at iteration $ITERATION!"
      rm -rf "$RALPH_DIR"
      exit 0
    fi
  fi

  if [[ $MAX_ITERATIONS -gt 0 ]] && [[ $ITERATION -ge $MAX_ITERATIONS ]]; then
    echo "⚠️ Ralph loop: Max iterations ($MAX_ITERATIONS) reached."
    rm -rf "$RALPH_DIR"
    exit 0
  fi

  ITERATION=$((ITERATION + 1))
  sed -i.bak "s/^iteration: .*/iteration: $ITERATION/" "$STATE_FILE" && rm -f "${STATE_FILE}.bak"
done
