---
name: no-comments
description: "Spawn Comment Sicko, fix accepted findings, and offer encodings for claimed constraints in Antigravity (agy)."
---

# No comments for Antigravity

Spawn Comment Sicko. Act on accepted findings.

## Scope

Use the caller's files or diff. Otherwise use the current diff against the base branch (`main`), including the working tree.

## Steps

1. Spawn a subagent using `invoke_subagent`:
   - `TypeName: "self"`
   - `Role`: 'Comment Sicko'
   - `Prompt`: Read `<pstack>/agents/comment-sicko.md` and audit the target scope. Report all useless comments, workaround sermons, and outdated narration. Mark refactor targets `MUST KILL`.
2. Inspect report. Reject application-code edits or scope escapes.
3. Fix trivial accepted flags by deleting dead code or unused comments.
4. For non-trivial refactors, implement the smallest root-cause fix in scope.
5. Report deletion count, restored comments, and any unenforced constraints.
