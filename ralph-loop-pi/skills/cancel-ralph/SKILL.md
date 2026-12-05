---
name: cancel-ralph
description: Cancel an active Ralph Loop in Pi (pi.dev). Use when the user wants to stop, cancel, or abort a running ralph loop.
---

# Cancel Ralph for Pi (pi.dev)

## Trigger

The user wants to cancel or stop an active Ralph loop.

## Workflow

1. Check if `.pi/ralph/scratchpad.md` (or `.cursor/ralph/scratchpad.md`) exists.

2. **If neither exists**: Tell the user "No active Ralph loop found."

3. **If either exists**:
   - Read current iteration count from the state file.
   - Remove state files:
     ```bash
     rm -rf .pi/ralph .cursor/ralph
     ```
   - Report: "Cancelled Ralph loop (was at iteration N)."

## Output

A short confirmation with the iteration count, or a message that no loop was active.
