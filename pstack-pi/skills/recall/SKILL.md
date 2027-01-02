---
name: recall
description: "Reconstruct recent working context from git logs, session state, and issues in Pi (pi.dev)."
---

# Recall for Pi (pi.dev)

Rebuild context across recent commits, branches, and Pi sessions.

## Steps
1. Inspect git state via `bash` (`git status`, `git log -n 15 --oneline`).
2. Check past session logs in `~/.pi/agent/sessions/` if available.
3. Synthesize a tight status brief:
   - **Capsule**: At most 5 bullets on current state.
   - **Threads**: Active branches and PRs.
   - **Problems**: Failing tests or open blockers.
   - **Next move**: The immediate next step to take.
