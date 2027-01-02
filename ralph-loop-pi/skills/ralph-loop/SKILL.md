---
name: ralph-loop
description: Start a Ralph Loop for iterative self-referential development in Pi (pi.dev). Use when the user asks to run a ralph loop, start an iterative loop, or wants repeated autonomous iteration on a task until completion.
---

# Ralph Loop for Pi (pi.dev)

## Trigger

The user wants to start a Ralph loop using Pi (`pi.dev`). An iterative development loop where the same prompt is fed back after every turn, allowing the minimalist agent to continuously improve until verified completion.

## Workflow

1. Gather the user's task prompt and optional parameters:
   - `max_iterations` (number, default 20)
   - `completion_promise` (text, or "null" if not set)

2. Create the directory `.pi/ralph/` if it doesn't exist, then write the state file at `.pi/ralph/scratchpad.md` with this exact format:

   ```markdown
   ---
   iteration: 1
   max_iterations: <N or 0>
   completion_promise: "<TEXT>" or null
   ---

   <the user's task prompt goes here>
   ```

3. Confirm to the user that the Ralph loop is active, then begin working on the task.
   - Alternatively, in Pi TUI, users can run `/ralph <prompt> --max 20 --completion-promise COMPLETE`.

## Guardrails

- If a completion promise is set, you may ONLY output `<promise>TEXT</promise>` when the statement is completely and genuinely true.
- Do not output false promises to escape the loop.
- Always recommend setting `max_iterations` as a safety net.

## Output

Confirm the loop is active (prompt, iteration limit, promise if set), then start working on the task immediately.
