#!/bin/bash

# Stop hook for Ralph Loop in Copilot agent environments.
set -euo pipefail

HOOK_INPUT=$(cat || true)

PROJECT_DIR="${COPILOT_PROJECT_DIR:-${CURSOR_PROJECT_DIR:-.}}"

if [[ -f "$PROJECT_DIR/.github/ralph/scratchpad.md" ]]; then
  RALPH_DIR="$PROJECT_DIR/.github/ralph"
  STATE_FILE="$RALPH_DIR/scratchpad.md"
  DONE_FLAG="$RALPH_DIR/done"
elif [[ -f "$PROJECT_DIR/.cursor/ralph/scratchpad.md" ]]; then
  RALPH_DIR="$PROJECT_DIR/.cursor/ralph"
  STATE_FILE="$RALPH_DIR/scratchpad.md"
  DONE_FLAG="$RALPH_DIR/done"
else
  exit 0
fi

FRONTMATTER=$(sed -n '/^---$/,/^---$/{ /^---$/d; p; }' "$STATE_FILE")
ITERATION=$(echo "$FRONTMATTER" | grep '^iteration:' | sed 's/iteration: *//')
MAX_ITERATIONS=$(echo "$FRONTMATTER" | grep '^max_iterations:' | sed 's/max_iterations: *//')
COMPLETION_PROMISE=$(echo "$FRONTMATTER" | grep '^completion_promise:' | sed 's/completion_promise: *//' | sed 's/^"\(.*\)"$/\1/')

if [[ ! "$ITERATION" =~ ^[0-9]+$ ]] || [[ ! "$MAX_ITERATIONS" =~ ^[0-9]+$ ]]; then
  echo "Ralph loop: state file corrupted. Stopping." >&2
  rm -rf "$RALPH_DIR"
  exit 0
fi

if [[ -f "$DONE_FLAG" ]]; then
  echo "Ralph loop: completion promise fulfilled at iteration $ITERATION." >&2
  rm -rf "$RALPH_DIR"
  exit 0
fi

if [[ $MAX_ITERATIONS -gt 0 ]] && [[ $ITERATION -ge $MAX_ITERATIONS ]]; then
  echo "Ralph loop: max iterations ($MAX_ITERATIONS) reached." >&2
  rm -rf "$RALPH_DIR"
  exit 0
fi

PROMPT_TEXT=$(awk '/^---$/{i++; next} i>=2' "$STATE_FILE")
if [[ -z "$PROMPT_TEXT" ]]; then
  rm -rf "$RALPH_DIR"
  exit 0
fi

NEXT_ITERATION=$((ITERATION + 1))
TEMP_FILE="${STATE_FILE}.tmp.$$"
sed "s/^iteration: .*/iteration: $NEXT_ITERATION/" "$STATE_FILE" > "$TEMP_FILE"
mv "$TEMP_FILE" "$STATE_FILE"

if [[ "$COMPLETION_PROMISE" != "null" ]] && [[ -n "$COMPLETION_PROMISE" ]]; then
  HEADER="[Ralph loop iteration $NEXT_ITERATION. To complete: output <promise>$COMPLETION_PROMISE</promise> ONLY when genuinely true.]"
else
  HEADER="[Ralph loop iteration $NEXT_ITERATION.]"
fi

FOLLOWUP="$HEADER

$PROMPT_TEXT"

jq -n --arg msg "$FOLLOWUP" '{"followup_message": $msg, "decision": "continue", "reason": $msg}'

exit 0
