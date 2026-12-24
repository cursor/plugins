---
name: show-me-your-work
description: "Audit agent work by inspecting git diffs, command executions, and test verification in Pi (pi.dev)."
---

# Show Me Your Work for Pi (pi.dev)

Audit changes and verification evidence produced during this Pi session.

## Steps
1. Run `git diff` against the base branch to inspect all modifications made with `edit` or `write`.
2. Check that no secrets, leftover debug statements, or test suppressions were committed.
3. Re-run test and linter commands directly using `bash`.
4. Output a verified summary of edits, passing tests, and open areas.
