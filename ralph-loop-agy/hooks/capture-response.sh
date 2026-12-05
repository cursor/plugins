#!/bin/bash

# PostInvocation / afterAgentResponse hook for Ralph Loop in Antigravity (agy).
# Checks if the agent's response contains a matching completion promise.
# If found, writes a done flag so the stop hook knows to end the loop.

set -euo pipefail

HOOK_INPUT=$(cat || true)

PROJECT_DIR="${AGY_PROJECT_DIR:-${CURSOR_PROJECT_DIR:-.}}"

# State file location
if [[ -f "$PROJECT_DIR/.agents/ralph/scratchpad.md" ]]; then
  RALPH_DIR="$PROJECT_DIR/.agents/ralph"
  STATE_FILE="$RALPH_DIR/scratchpad.md"
  DONE_FLAG="$RALPH_DIR/done"
elif [[ -f "$PROJECT_DIR/.cursor/ralph/scratchpad.md" ]]; then
  RALPH_DIR="$PROJECT_DIR/.cursor/ralph"
  STATE_FILE="$RALPH_DIR/scratchpad.md"
  DONE_FLAG="$RALPH_DIR/done"
else
  exit 0
fi

# Extract completion promise from state file frontmatter
FRONTMATTER=$(sed -n '/^---$/,/^---$/{ /^---$/d; p; }' "$STATE_FILE")
COMPLETION_PROMISE=$(echo "$FRONTMATTER" | grep '^completion_promise:' | sed 's/completion_promise: *//' | sed 's/^"\(.*\)"$/\1/')

# No promise configured, nothing to check
if [[ "$COMPLETION_PROMISE" = "null" ]] || [[ -z "$COMPLETION_PROMISE" ]]; then
  exit 0
fi

# Extract response text from hook input
RESPONSE_TEXT=""
if [[ -n "$HOOK_INPUT" ]]; then
  # Try reading text, message, or steps from json
  RESPONSE_TEXT=$(echo "$HOOK_INPUT" | jq -r '
    if .text then .text
    elif .message then .message
    elif .steps then (.steps | map(.content // .text // .userMessage // "") | join("\n"))
    elif .last_assistant_message then .last_assistant_message
    else empty end
  ' 2>/dev/null || true)
fi

# If RESPONSE_TEXT is empty, try reading the last lines of any local transcript
if [[ -z "$RESPONSE_TEXT" ]] && [[ -f "$PROJECT_DIR/.system_generated/logs/transcript.jsonl" ]]; then
  RESPONSE_TEXT=$(tail -n 20 "$PROJECT_DIR/.system_generated/logs/transcript.jsonl" 2>/dev/null || true)
fi

if [[ -z "$RESPONSE_TEXT" ]]; then
  exit 0
fi

# Check for <promise>TEXT</promise> in the response
PROMISE_TEXT=$(echo "$RESPONSE_TEXT" | perl -0777 -pe 's/.*?<promise>(.*?)<\/promise>.*/$1/s; s/^\s+|\s+$//g; s/\s+/ /g' 2>/dev/null || echo "")

if [[ -n "$PROMISE_TEXT" ]] && [[ "$PROMISE_TEXT" = "$COMPLETION_PROMISE" ]]; then
  touch "$DONE_FLAG"
fi

exit 0
