---
name: show-me-your-work
description: "Audit an agent's execution by inspecting transcripts, subagents, tool calls, and git diffs in Antigravity (agy). Use for 'show me your work', 'verify what was done', or reviewing long-running agent runs."
---

# Show Me Your Work for Antigravity

Audit what an agent actually did during an execution.

## In Antigravity

- Transcripts live at `<appDataDir>/brain/<conversation-id>/.system_generated/logs/transcript.jsonl` (and `transcript_full.jsonl`).
- Subagent invocations can be found by searching `invoke_subagent` in `transcript.jsonl`.
- Live file modifications are audited with `git diff`, `git status`, and test suite runs.

## Steps

1. Identify the session or subagent conversation ID to inspect.
2. Read the transcript to verify exact tool invocations, shell outputs, and exit codes.
3. Check the git diff for unintended edits, lingering debug logs, or broken invariants.
4. Run verification tests directly to prove assertions match reality.
5. Present a clear audit summary: tools executed, test results, modified files, and any unverified claims.
