---
name: no-comments
description: "Audit comments, remove useless narration and workaround sermons, and enforce clean self-documenting code in Pi (pi.dev)."
---

# No comments for Pi (pi.dev)

Audit the current diff against `main` using Comment Sicko's harsh rubric.

## Rules
- Delete obvious narration, commented-out dead code, and apologies.
- Keep only legal headers, external platform constraints, and public API docstrings.
- For workarounds, use Pi's `edit` tool to fix the root cause rather than keeping a comment explaining the workaround.
