#!/bin/bash

# afterAgentResponse hook for Ralph Loop in Copilot agent environments.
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
COMPLETION_PROMISE=$(echo "$FRONTMATTER" | grep '^completion_promise:' | sed 's/completion_promise: *//' | sed 's/^"\(.*\)"$/\1/')

if [[ "$COMPLETION_PROMISE" = "null" ]] || [[ -z "$COMPLETION_PROMISE" ]]; then
  exit 0
fi

RESPONSE_TEXT=$(echo "$HOOK_INPUT" | jq -r '.text // .last_assistant_message // empty' 2>/dev/null || true)
if [[ -z "$RESPONSE_TEXT" ]]; then
  exit 0
fi

PROMISE_TEXT=$(echo "$RESPONSE_TEXT" | perl -0777 -pe 's/.*?<promise>(.*?)<\/promise>.*/$1/s; s/^\s+|\s+$//g; s/\s+/ /g' 2>/dev/null || echo "")

if [[ -n "$PROMISE_TEXT" ]] && [[ "$PROMISE_TEXT" = "$COMPLETION_PROMISE" ]]; then
  touch "$DONE_FLAG"
fi

exit 0
