---
name: retire-a-bot
description: "Use when a bot or group chat is replaced or ended; saves history and leaves deleting to you."
---

# Retire a bot

**Type:** workflow skill.

Team Builder Stack · version 0.28.0

Replace or retire one bot or group chat so nothing durable is lost and nothing still points to it. Never delete a bot or group chat: the person deletes it after the replacement runs cleanly.

## Steps

1. Read the team spec and [principles](../explain-how-it-works/references/principles.md). Name what is retiring (bot or group chat) and any replacement.
2. **Save history:** Ask the person to export or save its chat history before anything changes, and wait until confirmed.
3. **Move durable facts to systems of record:** Read its records and log and ask what it knows beyond them; list each durable fact and its destination under Systems of record without writing yet.
4. **Sweep references:** Check skills, operating guides, about lines, profile facts, routines, team spec handoffs and blueprints, and unit records; list each reference and proposed change (list an operating guide for the person to remove when its type's last bot retires; never delete it).
5. **Unreadable places:** Name group chats or other bots' memories you cannot open, ask the person to check them, and count them clear only after they confirm.
6. **Plan and yes:** Summarize every change in one plain line and wait for a yes.
7. **Apply after yes:** Update the spec first, move facts, fix references, and build any replacement with [Build a bot](../build-a-bot/SKILL.md). Next weekly review flags facts about the retired bot via [Clean up knowledge](../clean-up-knowledge/SKILL.md).
8. **Pause, then person deletes:** Pause the old bot's routines (or guide the person) and keep the bot or group chat until the replacement's first clean run; then the person deletes the old bot, group chat, or unused skill themselves (state platform limits once and batch removal asks per [Shared rules](../shared-rules/SKILL.md)' Platform limits and removals rule).

**Reply.** What was saved and where, what moved, what still points to the old setup and why, what is paused, and what the person deletes and when.

## What good looks like

- Check: at most 200 words.
- Names what was saved and where, what moved, what still points to the old setup and why, what is paused, and what the person deletes and when.
- Wrong: bot or group chat deleted by this skill, edits made before yes, history not saved first, or unreadable place marked clear without confirmation.

## Team spec

Reads: Your team, Your workflows, Systems of record, and Records and logs, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

The person writes: "The Account C contract ended. Retire its bot."

> Plan (nothing changes until you say yes):
> 1. Save: export Account C's chat history to your records folder first.
> 2. Move: renewal history and last QBR notes to CRM Account C page; open questions to Account C's log.
> 3. Fix: remove Account C from the manager bot's daily brief and morning kickoff.
> 4. Check: I cannot read the Account C group chat; please check for anything missing from the CRM.
>
> The bot stays paused until you delete it yourself.
