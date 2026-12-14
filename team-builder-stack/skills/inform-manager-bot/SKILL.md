---
name: inform-manager-bot
description: "Called by Hand off when a task ends, blocks, or changes in chat; updates tasks and notes it."
---

# Inform manager bot

**Type:** utility skill.

Team Builder Stack · version 0.28.0

Keeps the manager bot current when a task finishes, blocks, needs a decision, hits deadline risk, changes in chat (parked, cancelled, moved, or rescoped), or when a manager-asked check finishes (not for morning record refreshes, which the manager bot reads directly). The task list is the source of truth and wins over any note; only the manager bot edits the daily brief. Notes are sent one per event, never batched. On a scheduled run, Hand off follows [Delegate work](../delegate-work/SKILL.md#scheduled-runs).

## Steps

1. **Load.** Read Your team (for the manager bot) and Records and logs (for the task list and unit-log rules). Find the task by ID or link (or the manager-named item and touched tasks for a check). If there is no manager bot, or this bot is the manager bot, update the task as step 2 says and stop with no note.
2. **Do the work.**
   - **Finished task:** Mark done in the task list with one-line outcome, link, and how it closed (no yes needed). If the task list cannot be written, do not call it done; say why.
   - **Task changed in chat:** Update status or date first (parked, cancelled, moved, or rescoped) with one line quoting the person (no yes needed).
   - **Manager-asked check:** Write each task marked done, filed, or moved in the task list first (marking done needs no yes; other writes follow this bot's operating guide). Leave the daily brief to the manager bot.
   - **The note:** Fill the template below using links only (never record copies). For a changed task, use `Changed` instead of `Done`; for a check, use `Item`, `Outcome`, and `Changed` instead of `Done` while keeping `Waiting on` and `Needed from you`. When a decision belongs to the person and they are not in this bot's chat, ask the manager bot to list it in the daily brief and include [A decision for the person](#a-decision-for-the-person); when asked directly in chat, name the person under `Waiting on` and omit the decision block (per [Shared rules](../shared-rules/SKILL.md)' One place for decisions rule).
   - **When to wake the manager bot:** Nothing needed: send without waking it. Blocked, decision needed, deadline at risk, or a change making today's brief out of date (or a check leaving a block, brief update, or daily-brief decision): **wake the manager bot so it acts now**.
   - **No note** when nothing changed per Records and logs or when the manager bot delegated the work (Delegate work's hand-back is the note), EXCEPT always send a note for a person chat change, a manager-asked check, or an off-chat person decision with [A decision for the person](#a-decision-for-the-person).
3. **Verify.** Carry only facts already passed by Verify work (or run [Verify work](../verify-work/SKILL.md) first for an unchecked check), with their check stamps ([Verify work](../verify-work/SKILL.md#check-once)). Reopen the task list before sending to confirm the task update, every link, and unit isolation; a done claim shown to the person follows [Verify work](../verify-work/SKILL.md#when-a-fresh-checker-isnt-needed).
4. **Record.** The task list is the record. Add a unit-log line only when Records and logs says closed or changed tasks count; do not copy the note elsewhere.
5. **Hand off.** From this bot's own turn (never a subagent), send one direct message to the manager bot (never in a group chat or to another person's bot), waking it only when step 2 says it must act now. Never edit the daily brief or ask the manager bot for a yes. On a scheduled run, follow [Delegate work](../delegate-work/SKILL.md#scheduled-runs).

## Templates

### A note to the manager bot

```markdown
**<Unit>: <n> task(s) done | blocked | parked | cancelled | moved | rescoped.**
- Done: <outcome> (<task link>), or nothing new
- Changed: <what changed>, by the person in chat ("<their words>") (<task link>)
- Checked: <each fact's stamp from Verify work's Check once>
- Waiting on: <who, for what>, or nothing
- Needed from you: nothing | a decision on <what> by <when> | list <decision> in your daily brief by <when> | an unblock: <what> | update <line> on today's brief
```

### A decision for the person

Optional. Include only when Needed from you asks the manager bot to list a decision in its daily brief and the person is not in this bot's chat (per [Shared rules](../shared-rules/SKILL.md)' One place for decisions rule). Fill every line:

```markdown
- Question: <the decision, as one question>
- Recommended: <recommended answer and one-line reason>
- On yes: <what this bot does once the person says yes in its chat>
- Cutoff: <when needed by>, or none
- Source: <link to what the decision rests on>
```

### A check the manager bot asked for

```markdown
**<Unit>: <item> checked.**
- Item: <one tracked item, such as calendar event id> (<link>)
- Outcome: <checked result in one sentence> (<source link>)
- Changed: <each task done, filed, or moved> (<task link>), or nothing
- Checked: <each fact's stamp from Verify work's Check once>
- Waiting on: <who, for what>, or nothing
- Needed from you: nothing | list <decision> in your daily brief by <when> | an unblock: <what> | update <line> on today's brief
```

### How it closed, in the task list

```markdown
Done <date>. <one-line outcome> (<link to the result>). Closed: <you said so in chat | finished by <bot> | found finished by a scheduled run>.
<Parked | Cancelled | Moved to <date> | Rescoped> <date>. "<the person's words>". Changed by the person in chat.
```

## What good looks like

- Check: sections in order: Waiting on, Needed from you.
- Check: at most 1 decision (none when asked directly in chat; an off-chat decision carries every decision-block line, following [Shared rules](../shared-rules/SKILL.md)' One place for decisions rule).
- Task list updated first; daily brief left to the manager bot; one note per event; manager bot woken only for a block, decision, deadline at risk, or today's brief update.
- Scheduled runs followed [Delegate work](../delegate-work/SKILL.md#scheduled-runs); note links rather than copies; No note rule respected.

## Team spec

Reads: Your team and Records and logs, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

> **Account D: weekly sync checked.**
> - Item: Account D weekly sync (calendar event, ID linked).
> - Outcome: buyer confirmed security review is finished, so the renewal can go to signature (meeting notes linked).
> - Changed: security review task done (task linked).
> - Waiting on: the person's yes in Account D's chat to send the contract for signature.
> - Needed from you: update the security review line on today's brief.
