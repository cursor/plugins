---
name: delegate-work
description: "Called by a skill when work splits, runs long, or belongs to another bot; hands off or runs it."
---

# Delegate work

**Type:** utility skill.

Team Builder Stack · version 0.28.0

Route work by who owns it:

- **Fresh subagent on this bot:** work this bot owns that splits by unit, source, or viewpoint, comes from Triage work, or takes more than a few steps or minutes, such as over three lookups or edits or a long-running task. Each subagent starts fresh with only its own material and writes one result file in the run folder.
- **Owning bot by direct message:** work another bot owns (another unit or specialist topic). Never give another bot's work to a subagent here. Send only to the person's own bots; work another person owns goes through a shared record, shared channel, or the person. On a scheduled run, follow [Scheduled runs](#scheduled-runs).

## Steps

1. **Load.** Read the team spec to find who owns the work under Your team. Gather links to each unit's record by unique ID and link templates where they live (never paste copies).
2. **Do the work.**
   - **Subagents (work this bot owns):** Follow the approved plan from [Plan the work](../plan-the-work/SKILL.md) (for plan-first skills or asked plans) or the calling skill's default pattern and limits (for non-plan-first skills, listing anything beyond limits as left out). Start a few workers at a time, each with the stage's shared contract, naming the skill, operating guide, [Shared rules](../shared-rules/SKILL.md), and step by name (never copying steps). A worker ends once its done test passes, a tool or source is down, a fact is missing, or a step needs a yes under [Human judgment](../explain-how-it-works/references/principles.md#human-judgment); it never waits to be resumed. Don't poll a worker; it returns when it's done. When a piece comes back for a fix, start a new worker from [Templates](#templates) and never resume the old one; give it the path to the old result file, the reason, and the same contract and stop rule, so it reads the skill and its template fresh. If a worker is stuck or runs overlong, stop it and fix it the same way. Merge only from result files by contract fields and name any piece that missed its done test.
   - **Another bot (work owned elsewhere):** Write a handoff message using the template below. If the handoff asks a question this work needs, finish your turn with that item marked waiting and fill it in when the reply arrives later. Never hold the turn open waiting for a reply.
3. **Verify.** Follow [Shared rules](../shared-rules/SKILL.md)' Never check your own work rule: run [Verify work](../verify-work/SKILL.md) from this bot's own turn (never inside a subagent) with the worker contract as the standard, and wait for its result. Subagent results are checked against reopened linked sources and isolation; handoffs are checked so the next bot can start without asking, every link opens, nothing belongs to another unit, and each passed-on fact carries its check stamp ([Verify work](../verify-work/SKILL.md#check-once)).
4. **Record.** Log what was sent, to whom, and who holds the work now (only when Records and logs says handoffs count as a unit change).
5. **Hand off.**
   - **Who replies:** Delegated work from a manager bot returns to the manager bot (that hand-back is its note; skip a duplicate Inform manager bot call except on person chat changes, manager-asked checks, or off-chat person decisions per [Inform manager bot](../inform-manager-bot/SKILL.md#steps)'s No note bullet). Direct asks reply in chat and let the calling skill's Hand off run Inform manager bot.
   - **Waiting:** Waiting on a person or external event uses a check-back per [Waiting on something](../write-a-workflow-skill/references/workflow-skill.md#waiting-on-something); another bot's reply arrives on its own and needs no check-back.
   - **Delivery:** Combine subagent results for the calling skill (keeping links, naming failed pieces without guessing, showing both sides and the settling source on conflicts) and clear the run folder once Record finishes. For another bot, message it directly from this bot's own chat (never via @mention in a group chat; any yes happens in the acting bot's own chat). **Wake the receiving bot whenever you or the person is waiting on that handoff so it acts now**; notes nobody is waiting on do not wake it. On a scheduled run, follow [Scheduled runs](#scheduled-runs).

## Scheduled runs

A routine run never messages another bot directly. Write the handoff into the run's dated file or report and hand it off through your own bot once the person replies in your chat.

## Templates

### A message to a subagent

```markdown
**Read first.** <skill name, bot's operating guide, Shared rules>. Read them before starting.
**Your piece.** <one unit, source, item, or viewpoint>
**Your material.** <ID and links to only this piece's sources; for a fix, earlier result file and failure reason>
**What to do.** <step name and stage brief>
**Return.** <contract output fields, each finding linked>
**Result file.** <run folder>/<piece>.md
**Done when.** <done test>. If blocked, write "not covered" and why; never guess.
```

### A handoff message

```markdown
**To <owning bot>.**
**Done.** <what is finished, with links>
**Next.** <what to do>
**What you need.** <links to the record>
**Checked.** <Checked: <who> <date and time, home zone> against <source link> (as of <source date>[, row <id>]); result <path>, or "not checked" with why>
**Needed by.** <when>
```

### A combined result

```markdown
**<unit>, <number> pieces run side by side.**
- <piece>: <finding> (<link>)

<All returned, or which piece failed and why.> <Any conflict and the settling source.>
```

## What good looks like

- Work another bot owns went to that bot, never to a subagent here; on a scheduled run, it followed Scheduled runs; any handoff someone waits on wakes the receiving bot.
- Each subagent saw only its own material, failed pieces are named without guessing, the next bot can start without asking, and the log shows who holds the work now.

## Team spec

Reads: Your team, Systems of record, and Records and logs, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

> **To the product specialist.** Done: Account A wants 40 more seats from 1 April (call, 26 Sep, linked). Next: confirm which plan fits and any volume discount. Needed by Thursday for the renewal note. Account page linked.
