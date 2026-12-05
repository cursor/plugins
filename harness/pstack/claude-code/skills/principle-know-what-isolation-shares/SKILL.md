---
name: principle-know-what-isolation-shares
description: "Apply when you give a worker an 'isolated' environment: a git worktree, a container, a tmp dir, a separate port. List what it still shares with the user and with other workers, and make each shared thing safe by structure, not instruction."
disable-model-invocation: true
---

# Know What Isolation Shares

An isolated workspace is isolated only along some axes. Before you hand one to a worker, list what it still shares, and treat each shared thing as the user's state.

- **Git worktrees share the repository's database.** Branches, tags, the stash, hooks, config and the reflog are common to every worktree. `git stash`, `git stash drop` or `git stash clear` in one worktree reads and rewrites the user's stashes in all of them. Workers never run any `git stash` command; they make WIP commits on their own branch. The same goes for deleting or force-moving branches they didn't create.
- **A local stack shares ports, databases and caches.** Reserve the user's ports and data stores (their dev server, their local database, Redis DB 0). Give each worker its own ports and its own database or key prefix, and have it clean them up when it finishes.
- **The machine shares credentials and long-lived processes.** Cloud sessions, tokens and background servers belong to the user. A worker doesn't refresh, kill or reuse them without asking.
- **Encode the list.** Put the reserved ports, the banned commands and the cleanup duties in the worker's kickoff. Better still, enforce them with a hook or wrapper that refuses the command (see **Encode Lessons in Structure**). A rule a worker can forget isn't isolation.

This applies **Separate Before Serializing Shared State** to the environment itself: first find the sharing that the word "isolated" hides, then remove it.
