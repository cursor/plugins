#!/bin/bash

# Ralph Loop Stop hook for Claude Code.
# Controls whether Claude Code stops its turn or continues iterating.
#
# Claude Code Stop hook API:
#   Input (stdin):  { "stop_hook_active": bool, "last_assistant_message": "<text>", ... }
#   Output (stdout): { "decision": "block", "reason": "<text>" } to continue, or {} / exit 0 to allow stop

set -euo pipefail

HOOK_INPUT=$(cat || true)

PROJECT_DIR="${CLAUDE_PROJECT_DIR:-${CURSOR_PROJECT_DIR:-.}}"

# State file location: check .claude/ralph first, then .cursor/ralph
if [[ -f "$PROJECT_DIR/.claude/ralph/scratchpad.md" ]]; then
  RALPH_DIR="$PROJECT_DIR/.claude/ralph"
  STATE_FILE="$RALPH_DIR/scratchpad.md"
  DONE_FLAG="$RALPH_DIR/done"
elif [[ -f "$PROJECT_DIR/.cursor/ralph/scratchpad.md" ]]; then
  RALPH_DIR="$PROJECT_DIR/.cursor/ralph"
  STATE_FILE="$RALPH_DIR/scratchpad.md"
  DONE_FLAG="$RALPH_DIR/done"
else
  # No active loop. Allow Claude to end the turn.
  exit 0
fi

# Parse state file frontmatter
FRONTMATTER=$(sed -n '/^---$/,/^---$/{ /^---$/d; p; }' "$STATE_FILE")
ITERATION=$(echo "$FRONTMATTER" | grep '^iteration:' | sed 's/iteration: *//')
MAX_ITERATIONS=$(echo "$FRONTMATTER" | grep '^max_iterations:' | sed 's/max_iterations: *//')
COMPLETION_PROMISE=$(echo "$FRONTMATTER" | grep '^completion_promise:' | sed 's/completion_promise: *//' | sed 's/^"\(.*\)"$/\1/')

# Validate iteration is numeric
if [[ ! "$ITERATION" =~ ^[0-9]+$ ]] || [[ ! "$MAX_ITERATIONS" =~ ^[0-9]+$ ]]; then
  echo "Ralph loop: state file corrupted. Stopping." >&2
  rm -rf "$RALPH_DIR"
  exit 0
fi

# Check if last assistant message fulfilled the completion promise
if [[ "$COMPLETION_PROMISE" != "null" ]] && [[ -n "$COMPLETION_PROMISE" ]]; then
  LAST_MESSAGE=$(echo "$HOOK_INPUT" | jq -r '.last_assistant_message // .text // empty' 2>/dev/null || true)
  if [[ -n "$LAST_MESSAGE" ]]; then
    PROMISE_MATCH=$(echo "$LAST_MESSAGE" | perl -0777 -pe 's/.*?<promise>(.*?)<\/promise>.*/$1/s; s/^\s+|\s+$//g; s/\s+/ /g' 2>/dev/null || echo "")
    if [[ "$PROMISE_MATCH" = "$COMPLETION_PROMISE" ]]; then
      touch "$DONE_FLAG"
    fi
  fi
fi

# Check if completion promise was fulfilled
if [[ -f "$DONE_FLAG" ]]; then
  echo "Ralph loop: completion promise fulfilled at iteration $ITERATION." >&2
  rm -rf "$RALPH_DIR"
  exit 0
fi

# Check max iterations
if [[ $MAX_ITERATIONS -gt 0 ]] && [[ $ITERATION -ge $MAX_ITERATIONS ]]; then
  echo "Ralph loop: max iterations ($MAX_ITERATIONS) reached." >&2
  rm -rf "$RALPH_DIR"
  exit 0
fi

# Extract prompt text
PROMPT_TEXT=$(awk '/^---$/{i++; next} i>=2' "$STATE_FILE")
if [[ -z "$PROMPT_TEXT" ]]; then
  echo "Ralph loop: no prompt text found in state file. Stopping." >&2
  rm -rf "$RALPH_DIR"
  exit 0
fi

# Increment iteration
NEXT_ITERATION=$((ITERATION + 1))
TEMP_FILE="${STATE_FILE}.tmp.$$"
sed "s/^iteration: .*/iteration: $NEXT_ITERATION/" "$STATE_FILE" > "$TEMP_FILE"
mv "$TEMP_FILE" "$STATE_FILE"

# Build followup message
if [[ "$COMPLETION_PROMISE" != "null" ]] && [[ -n "$COMPLETION_PROMISE" ]]; then
  HEADER="[Ralph loop iteration $NEXT_ITERATION. To complete: output <promise>$COMPLETION_PROMISE</promise> ONLY when genuinely true.]"
else
  HEADER="[Ralph loop iteration $NEXT_ITERATION.]"
fi

FOLLOWUP="$HEADER

$PROMPT_TEXT"

# Output Claude Code block decision (decision: block keeps Claude working)
jq -n --arg msg "$FOLLOWUP" '{
  "decision": "block",
  "reason": $msg,
  "followup_message": $msg
}'

exit 0
