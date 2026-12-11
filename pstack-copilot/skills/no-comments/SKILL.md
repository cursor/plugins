---
name: no-comments
description: "Audit comments, remove useless narration and workaround sermons, and enforce clean self-documenting code in GitHub Copilot."
---

# No comments for GitHub Copilot

Audit the current diff against `main` using Comment Sicko's harsh rubric.

## Rules
- Delete obvious narration, commented-out dead code, and apologies.
- Keep only legal headers, external platform constraints, and public API docstrings.
- For non-trivial workarounds, fix the underlying root cause in code rather than leaving a comment explaining the broken state.
