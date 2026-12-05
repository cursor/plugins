---
name: recall
description: "Reconstruct recent working context from git logs, recent PRs, and Copilot session state. Use for 'recall my work on X' or 'where did I leave off'."
---

# Recall for GitHub Copilot

Rebuild context across recent commits, branches, and issues.

## Steps
1. Inspect git state (`git status`, `git log -n 15 --oneline`).
2. Check open PRs and issues via `gh pr list` / `gh issue list`.
3. Synthesize a tight status brief:
   - **Capsule**: At most 5 bullets on where the work stands.
   - **Threads**: Current branches and PRs.
   - **Problems**: Failing tests or open blockers.
   - **Next move**: The immediate next step to take.
