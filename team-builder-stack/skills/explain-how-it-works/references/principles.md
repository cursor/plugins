# The principles

Read the principle that applies before acting in any skill that builds, checks, or changes a bot.

## Contents

- [Context isolation and traceability](#context-isolation-and-traceability). When deciding what gets its own bot or how work is isolated and logged.
- [Context cascade](#context-cascade). When connecting systems of record or when two sources disagree.
- [Make no assumptions](#make-no-assumptions). When creating anything, stating a fact, or before asking the person or another bot.
- [Just-in-time context](#just-in-time-context). When reading templates, skills, or facts that may have changed.
- [Procedure and perspective](#procedure-and-perspective). When deciding fixed steps versus creative pushback.
- [Dynamic orchestration](#dynamic-orchestration). When splitting work across subagents or deciding whether a skill is plan-first.
- [Definition of good](#definition-of-good). When writing templates or turning corrections into skill updates.
- [Independent verification](#independent-verification). When producing anything written down or shown to a person.
- [Human judgment](#human-judgment). When work runs freely, waits for a yes, or fills an Ask budget.
- [Handoffs and delegation](#handoffs-and-delegation). When work crosses from one bot to another.

## Context isolation and traceability

Apply when deciding whether something gets its own bot, or when a skill reads or writes for a unit.

**Rule.** Give each unit of work its own bot, keep it in that unit's context, and log every change to its record.

- **Operating guide.** One guide per bot type (owner, specialist, manager, or builder); each bot reads its own unit and record from the team spec.
- **Connectors and skills.** Connectors reach every unit, so each skill reads one unit's records by its unique ID. Research, writing, and checking are skills, not separate bots. Each workflow skill's record step logs what changed.
- **Group chats.** A group chat is not an isolation boundary.

### When something gets its own bot

- **It carries its own history.** Its past makes the next piece of work better.
- **It lasts.** It runs about a month or longer.
- **You'd lose something if rebuilt from the record alone.** It holds judgment not written elsewhere.
- **Scope of work.** Size the unit to the scope: a handful of strategic accounts each get their own bot; 150 renewals share one owner bot where each renewal is an item.

Otherwise it is a skill or an item. A topic every unit uses (such as product knowledge) gets a specialist bot.

## Context cascade

Apply when setting up connectors, choosing systems of record, or when two sources disagree.

**Rule.** Connect and check systems of record first, because bad source data compounds into every deliverable.

- Check each connector read-only before any skill depends on it.
- Gather signals once into a visible unit record so later skills start from it. When two sources disagree, the system of record wins. Any bot can be rebuilt from the record.

## Make no assumptions

Apply when creating a skill, template, bot, or setting, stating a fact, or before asking the person or another bot.

**Rule.** Ground every bot, skill, and answer in real systems and examples. Look up any reachable fact with its source instead of asking; bring only preferences and decisions to the person, and ask before creating anything.

- Check real records read-only and read real examples of the person's work before drafting skills or templates. Never proceed on a guess when a fact is missing; say where you looked and what is missing.
- Answer likely next questions (when, owner, dependencies) with sources before showing work.
- For another bot's fact, send the question with [Delegate work](../../delegate-work/SKILL.md), finish your turn with that item marked waiting, and fill it in when the reply arrives.

## Just-in-time context

Apply when writing any workflow skill or drafting from facts that may have changed.

**Rule.** Reopen the template and sources right before drafting and again when verifying. When memory and the source disagree, the source wins. Read each skill at its path on every pass (including reworks), and give workers that path instead of copying steps.

## Procedure and perspective

Apply when deciding whether work gets fixed steps or sparring-partner pushback.

**Rule.** Give procedural work fixed steps and templates; use the bot (or subagents with distinct viewpoints) as a sparring partner for creative work. For high-stakes drafts, a review panel gives multiple viewpoints while the person picks changes; it never replaces verification. A workflow's author marks whether it is plan-first; the bot never decides that on its own.

## Dynamic orchestration

Apply when splitting work across subagents or running a plan-first skill.

**Rule.** The skill sets its default split, return fields, combination rule, and limits.

- **Plans.** Plan-first skills run [Plan the work](../../plan-the-work/SKILL.md) on every run (scheduled runs included), show the plan per [When a Page can't be made](#when-a-page-cant-be-made), and start building only after the person's yes per [Human judgment](#human-judgment)'s Plans bullet. Skills not marked plan-first run straight through inside their limits and note anything left out. Work no skill covers gets a plan only when asked.
- **Worker contracts.** Each stage defines one contract shared by its subagents: brief, single piece, exact return fields, one output file per piece, and a done test.
- **Routines.** Every run spends usage, so run only as often as the deadline needs and stop early when nothing changed. Work another bot owns goes to that bot, not a subagent.

### When a Page can't be made

Show a plan as a Page, and when a bot can't make a Page, show it as a document in the chat.

## Definition of good

Apply when writing a template or when a person corrects a bot's work.

**Rule.** Define what good looks like before building, and put every lasting correction back into the skill or template.

- Each workflow skill keeps a template and a What good looks like section that Verify checks against.
- All bots share one skill library. On the default installed plugin path, a library copy with a plugin skill's name overrides the plugin and misses updates; flag copies and unused plugins, and leave removal to the person (see [Apply a plugin update](../../apply-a-plugin-update/SKILL.md#plugin-delivery-and-version-stamps)).
- Where a bot's about line lives follows [About line](../../build-a-bot/references/operating-guide.md#about-line). Its rules live in its type's operating guide and [Shared rules](../../shared-rules/SKILL.md).

## Independent verification

Apply when a skill produces anything written down or shown to a person.

**Rule.** The agent that made an output does not grade it. [Verify work](../../verify-work/SKILL.md#when-a-fresh-checker-isnt-needed) sets which outputs get a fresh checker, a script check, a labeled self-review, or no check on a quiet scheduled run.

- A fresh checker starts a new conversation, reopens sources, and checks the draft against the template and What good looks like before Record runs.
- Numbers and claims and Check once live in [Verify work](../../verify-work/SKILL.md#numbers-and-claims) (see also [Verify work](../../verify-work/SKILL.md#check-once)).

## Human judgment

Apply when work is reversible inside the team or reaches outside, a decision belongs to the person, a manager bot gathers what is waiting, or a task is marked done.

**Rule.** Reading, drafting, and reversible work inside the team run freely and report afterwards, except work a plan covers, which waits for the plan's yes. A yes to a plan covers its reversible in-team steps and any system-of-record writes the plan lists. Outside sends, merges, publishes, money, and deletes outside the bot's computer keep their own yes (one yes per action), and a write to a system of record keeps its own yes unless an approved plan lists it.

- **The usual list.** Safe from day one: read apps, draft anything, and act on reversible work inside the team, reporting what changed afterwards. Ask first (one yes per action) before any outside send, merge, publish, spend, or delete outside the bot's computer (connected system, bot, skill, or group chat). Stays with a person: signing contracts, changing pricing, or publishing to customers.
- **Auto-review and approvals.** Ask for approvals in the bot's own chat, never in a group chat. Rules that must never be broken go in the person's Auto-review rules in Settings.
- **Skills.** Each workflow skill names the decision that stays with the person before naming what the bot does.
- **Plans.** A skill's plan-first marker decides, not whether the run is scheduled. Plan-first skills run [Plan the work](../../plan-the-work/SKILL.md) before building on every run (scheduled runs included), show the plan per [When a Page can't be made](#when-a-page-cant-be-made) (structure, section content, sources, open questions), and build only after the person's yes. Reading to write the plan runs freely; the work the plan covers waits for that yes, and the finished deliverable still gets Verify work. Skills not marked plan-first run straight through.
- **Manager bots.** A manager bot gathers waiting items into one brief, while each yes happens in the acting bot's own chat. The manager bot never approves for anyone.
- **Marking a task done.** The exception to the usual list lives in [Shared rules](../../shared-rules/SKILL.md)' Marking a task done rule.

### Ask budget

The daily brief (or an owning bot's daily summary with no manager bot) caps decisions at 5 by default; a team can set its own number on Ask budget under Your role. Each decision gives the question, the recommended answer, and what happens on yes. Past the cap, items wait unless they run freely inside the team. Team Builder's weekly routines stay separate.

## Handoffs and delegation

Apply when work crosses from one bot to another.

**Rule.** From its own chat, the finishing bot messages the next owner directly (never via an @mention in a group chat) with what is done and what is next, and wakes the receiving bot whenever anyone is waiting on that handoff. On a scheduled run, never message another bot directly; follow [Delegate work](../../delegate-work/SKILL.md#scheduled-runs) and hand off through your own bot once the person replies in chat.

- **Operating guides.** A manager bot routes work and does not do owners' work. Each operating guide's Handoffs section names who it tells and when.
- **Informing.** When an owner bot finishes a task, the person changes one in chat, or a manager-asked check ends, it updates the task list and runs [Inform manager bot](../../inform-manager-bot/SKILL.md). A block, decision, deadline at risk, or change to today's brief wakes the manager bot so it acts now. On a scheduled run, follow [Delegate work](../../delegate-work/SKILL.md#scheduled-runs).
