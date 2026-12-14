---
name: build-a-bot
description: "Use when adding an owner, specialist, or manager bot; builds it from its type guide."
---

# Build a bot

**Type:** workflow skill.

Team Builder Stack · version 0.28.0

Build one more bot from its type guide. You change only another bot's name and description (about line per [About line](references/operating-guide.md#about-line)); each bot sets its own memory, routines, and plugins, and you never delete a bot.

## Steps

1. Read the team spec and [principles](../explain-how-it-works/references/principles.md), and list existing blueprints and bots under Your team.
2. Ask which bot they need (short multiple-choice unless stated) and wait: next unit of an existing kind (from its Bot template), first bot of a new kind, specialist bot for a shared topic, or manager bot (the person's existing primary bot when they have one). If a bot already owns that unit or topic, improve it with [Coach my bots](../coach-my-bots/SKILL.md) instead.
3. **Same kind, same guide.** Every bot of one type shares one operating guide and skills; unit specifics live only in the team spec, never in shared skills or guides.
4. Name the unit, verify it passes [When something gets its own bot](../explain-how-it-works/references/principles.md#when-something-gets-its-own-bot) (otherwise make it a workflow skill), look it up read-only in each system to confirm its ID, and apply [Personal bots and team bots](references/operating-guide.md#personal-bots-and-team-bots) for confidential work.
5. **Show one build plan and wait for one yes.** Per [Human judgment](../explain-how-it-works/references/principles.md#human-judgment), one plan yes covers creating the bot (5.1), saving its operating guide and skills (5.2, noting if edits affect other bots), messaging setup and preparing paused routines (5.3), and updating Your team (step 12). Turning on live routines and dropping template memories keep their own explicit yes. Also draft plain-English Auto-review rule suggestions tailored to this bot's Systems of record for the person to confirm on a card or add in Auto-review rules in Settings. After each save, Verify work reads the saved version back before calling it done. When the manager bot is the existing primary bot, skip 5.1 and run 5.2 and 5.3.
   1. **Create the bot** named by its unit only (for owner bots).
   2. **Save its operating guide and skills.** If its type has no operating guide yet, draft one from [Guide skill](references/operating-guide.md#guide-skill), run the spec check (passing the person's rules file when one exists), fix every line it flags before you save, and record the guide name and path. Save any workflow skills via [Write a workflow skill](../write-a-workflow-skill/SKILL.md) (named per [Naming a skill](../write-a-workflow-skill/references/workflow-skill.md#naming-a-skill)) with every step and spec field filled (write `none` and the reason, never blank). Run the spec check that comes with this plugin on the draft before you save, as the [spec check reference](../build-my-team/references/spec-check/README.md#check-a-draft) says, and pass the person's rules file when one exists. Fix every line it flags before you save. Ask on missing facts; never guess. Include [Clean up knowledge](../clean-up-knowledge/SKILL.md); never save copies of Team Builder skills or write skill files in working folders.
   3. **Message the new bot** directly (waking it) with its unit, ID, the three [Profile facts](references/operating-guide.md#profile-facts) (naming any template fact each replaces and requesting exact read-back), instructions to Read its operating guide and Shared rules now, and any paused routines per [Waiting on something](../write-a-workflow-skill/references/workflow-skill.md#waiting-on-something).
6. Confirm plugin skill availability per [Apply a plugin update](../apply-a-plugin-update/SKILL.md#plugin-delivery-and-version-stamps).
7. **Specialist bot:** Only for topics needing judgment and memory over time (fixed references are standard skills per [workflow-skill.md](../write-a-workflow-skill/references/workflow-skill.md#standard-utility-or-workflow-specific)). Answers other bots with sources; owns none of their work.
8. **Manager bot:** Read a few real records first (confirm if not the existing primary bot).
   - Runs one morning kickoff (writes each owner bot's ask to a dated file per [Delegate work](../delegate-work/SKILL.md#scheduled-runs); move existing owner routines into it unless asked otherwise).
   - Routes requests via Triage work and Delegate work without doing owners' work; follows up on blocked or overdue items and surfaces only person-only decisions in the daily brief within [Ask budget](../explain-how-it-works/references/principles.md#ask-budget).
   - Daily brief reads the task list and unit records first (plus decision blocks from [Inform manager bot](../inform-manager-bot/SKILL.md)), lists tasks closed without the person, and updates today's brief silently in place when a note marks it out of date. Every yes still happens in the acting bot's own chat.
9. **Handoffs:** Direct messages via [Delegate work](../delegate-work/SKILL.md) (waking the receiving bot whenever someone waits on the handoff; scheduled runs follow [Delegate work](../delegate-work/SKILL.md#scheduled-runs)) and [Inform manager bot](../inform-manager-bot/SKILL.md) from owner bots.
10. **Check boundary and blueprint:** Ask the new bot to list incoming memories by exact text and mark any from another unit; after the person's explicit yes, forget them per [Clean up knowledge](../clean-up-knowledge/SKILL.md#apply) and confirm it knows nothing about another unit. Run once by hand in its own chat. Before building a second unit of the same kind, have the model bot share a Bot template of itself.
11. **When a bot type changes,** edit its operating guide once:
   - Show the change. Run the spec check that comes with this plugin on the draft before you save, as the [spec check reference](../build-my-team/references/spec-check/README.md#check-a-draft) says, and pass the person's rules file when one exists. Fix every line it flags before you save. Save after a yes, and have Verify work read it back.
   - Profile fact changes go to each bot of that type in one plain line per bot (naming replaced fact number and text and requesting exact read-back).
12. **Update Your team** (covered by the step 5 plan yes) with blueprint, model bot and template link, skills, and handoffs.

**Reply.** New bot, what it owns, what came from the template vs. spec (including dropped memories), who messages it, and when it runs next.

## What good looks like

- Check: at most 150 words.
- Names the new bot, what it owns, what came from the template vs. spec (including dropped memories), who messages it, and when it runs next.
- Wrong: bot, skills, or spec changed before the plan yes; live routine turned on or template memory dropped without its own yes; unit fact in a shared skill or guide; or another unit's memory still saved.

## Team spec

Reads: Your role, Your team, Your workflows, Systems of record, and Records and logs, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

The person writes: "Account A is set up. Do Account B next."

> I found Account B in the CRM (ID linked) and your notes. Plan: you add Account A's Bot template from its link; I rename the copy to Account B, update its about line, add it to the team spec, and message it its three profile facts and setup. Your manager bot's morning kickoff writes Account B's dated ask each morning, so Account B needs no routine of its own. Any memories from Account A will be listed for your yes to drop before its first run. Shall I start?
