---
name: triage-work
description: "Called by a skill when items arrive in a stream; sorts each to a skill, a bot, or you."
---

# Triage work

**Type:** utility skill.

Team Builder Stack · version 0.28.0

Sort incoming items so work this bot owns goes to a fresh subagent with only its own material, work another bot owns goes to that bot via [Delegate work](../delegate-work/SKILL.md) (following [Delegate work](../delegate-work/SKILL.md#scheduled-runs) on a scheduled run), and decisions go to the person in one list.

## Steps

1. **Load.** Read the team spec for the person's bots and what each owns. Look up each item's unit in the real system by its unique ID; never place an item from its title alone.
2. **Do the work.** Give each item one line and one place:
   - **A skill this bot runs:** belongs to a unit or topic this bot owns.
   - **The bot that owns it:** another bot owns its unit or topic.
   - **The person:** needs a decision, relationship, or yes under [Human judgment](../explain-how-it-works/references/principles.md#human-judgment). Look up facts first instead of asking. Work that runs freely or that the person already asked for goes to the owning bot per [Shared rules](../shared-rules/SKILL.md)' Act on a clear instruction rule; decisions follow One place for decisions.
   - **Nowhere yet:** belongs to no unit anyone owns. Note what would place it next time, and flag repeat unowned items as candidates for a new skill or bot without creating either.
3. **Verify.** Run [Verify work](../verify-work/SKILL.md) with the list and Your team and wait for its result: each item has one place, nothing needing a decision went to a bot, and nothing owned elsewhere stayed here. Fix what it finds.
4. **Record.** Save the list and log how many items came in and where each went.
5. **Hand off.** Dispatch via [Delegate work](../delegate-work/SKILL.md) (following [Delegate work](../delegate-work/SKILL.md#scheduled-runs) on a scheduled run) and send the person one list using the template below.

## Template

```markdown
**<when>: <number> items.**
- <item, in one line>. <Where it went: a skill on this bot, the owning bot, or for you, with the reason.>

**For you.** <Items needing your decision, plus what I need to place any unowned item next time.>
```

## What good looks like

- Every item has one place; nothing needing a decision went to a bot; the person reads one list.
- Work this bot owns went to a fresh subagent with only its own material; work another bot owns went to that bot (following Scheduled runs on a scheduled run).

## Team spec

Reads: Your team and Systems of record, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

> **This morning's requests, 5 items.**
> - Account A seat count question. Sent to Account A.
> - Two renewal notes due this week. Started with the renewal note skill, one subagent each.
> - Pricing exception for Account D. For you: pricing stays with a person.
> - Partner intro from a new company. For you: no bot owns this yet.
