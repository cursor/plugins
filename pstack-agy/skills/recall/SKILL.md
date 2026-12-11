---
name: recall
description: "Reconstruct your recent working context from chat history, transcripts, live git state, and shared records in Antigravity (agy). Use for 'recall my work on X', 'catch me up', or 'where did I leave off'."
---

# Recall for Antigravity

Rebuild recent working context and hand back a tight capsule of current state and next steps.

In Antigravity:
- Conversation transcripts live at `<appDataDir>/brain/<conversation-id>/.system_generated/logs/transcript.jsonl` (and `transcript_full.jsonl`).
- Workspace project artifacts live in the current workspace and `.agents/`.
- Git history and branches live in the local repo (`git status`, `git log -n 10 --oneline`).

## Steps

1. Lock scope: time window (default last 7 days), target topic, and workspace.
2. Read recent session transcripts and git logs to extract topics, decisions, open threads, and artifact branches.
3. Check live state with `git status`, `git diff`, and forge tools (`gh pr status`).
4. Output a concise capsule:
   - **Capsule**: At most 5 bullets of what this work is and where it stands.
   - **Threads**: Tagged status lines (`[merged]`, `[in flight]`, `[verified]`).
   - **Problems**: Recurring blockers or failing tests.
   - **Next move**: The single most useful next action.
