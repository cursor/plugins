---
name: show-me-your-work
description: "Audit agent work by inspecting git diffs, command executions, and test verification in GitHub Copilot."
---

# Show Me Your Work for GitHub Copilot

Audit the changes and verification evidence produced during this session.

## Steps
1. Run `git diff` against the base branch to inspect every changed line.
2. Verify that no secrets, leftover debug statements, or test suppressions were committed.
3. Re-run test and linter commands directly.
4. Output a verified summary of edits, passing tests, and open areas.
