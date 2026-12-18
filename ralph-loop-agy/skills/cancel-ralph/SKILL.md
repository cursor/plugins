---
name: cancel-ralph
description: Cancel an active Ralph Loop in Antigravity (agy). Use when the user wants to stop, cancel, or abort a running ralph loop.
---

# Cancel Ralph for Antigravity

## Trigger

The user wants to cancel or stop an active Ralph loop.

## Workflow

1. Check if `.agents/ralph/scratchpad.md` (or `.cursor/ralph/scratchpad.md`) exists.

2. **If neither exists**: Tell the user "No active Ralph loop found."

3. **If either exists**:
   - Read the state file to get the current iteration from the `iteration:` field.
   - Remove the state files and any done flags:
     ```bash
     rm -rf .agents/ralph .cursor/ralph
     ```
   - Report: "Cancelled Ralph loop (was at iteration N)."

## Output

A short confirmation with the iteration count, or a message that no loop was active.
