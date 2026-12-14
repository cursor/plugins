# Team spec

This is the blank team spec Build my team fills in with the person and writes to `/workspace/team-builder-stack/team-spec.md`. It's the one source of truth for how their team is put together, and [Spec check](spec-check/README.md) checks it against the skill library. Fill a field from the person's real systems and answers, and leave it empty rather than guess. Never put passwords, keys, customer data, or facts about one unit in it.

Keep the shape: one `- Field: value` line per field, one `### <name>` block per entry, and one line per item in a list. Copy an entry block for each new entry. Write a change here first, after a yes, then change the bot it's about.

## Updated

- Version:
- Date:
- Change log:

## Your role

The person’s role, the business outcomes they drive and their KPIs, their unit of work and how many they carry, their home time zone, optional Ask budget, and the weekly bot review, with its day, time, and length. Ask budget is optional; leave it empty for the default or set the team's own number, as [Ask budget](../../explain-how-it-works/references/principles.md#ask-budget) says. When the person changes the audit defaults from [Run the weekly bot review](../../run-the-weekly-bot-review/SKILL.md#audit-caps), record their numbers on the Weekly bot review line.

Unit of work is what carries its own history, sized to the person’s scope of work, such as an account, a project, or a renewal book. Every routine schedule is written in the home time zone, wherever the person is when it’s made.

- Role:
- Business outcomes and KPIs:
- Unit of work:
- How many you carry:
- Home time zone:
- Ask budget:
- Weekly bot review:

## Your team

One bot blueprint for each kind of unit, plus Team Builder, and the handoffs between bots. Each blueprint links to its bot template and never copies it.

Who verifies names the specialist or manager bot that checks a bot’s work when the bot can’t start a fresh checker itself, or says none: then the bot writes nothing and tells the manager bot, or the person if there’s no manager bot, that the check couldn’t run. Add one block for each bot blueprint or single bot, named the way the person names it. Type is manager, owner, specialist, or builder. Operating guide names the skill this bot reads at the start of every task, one per bot type. Blueprint is yes when every unit of that kind gets a bot built from one bot template, and no for a single bot. A queue one owner bot owns, such as tickets or candidates, is one block. Skills are named by their slugs, never copied. Connectors names the connectors this bot uses, or none and why. Team Builder’s skills come from the Team Builder Stack plugin. Plugin maintainer is optional. It names who maintains this plugin for the person. Plugin delivery is installed (default), or synced into the library by the plugin maintainer; both paths and synced-skill version stamps follow [Apply a plugin update](../../apply-a-plugin-update/SKILL.md#plugin-delivery-and-version-stamps)'s Plugin delivery and version stamps section. An approved change to a skill this plugin ships is a suggestion, the way Run the weekly bot review says. If that name is a bot, send it with Delegate work. If it is a person, or the line is empty, Team Builder gives the person the text to send. A handoff’s ends are a bot named under Your team, You, or Every bot. Waits says whether the sender waits, and for what (the report lines its skill reads), or no and why. A bot that another bot's scheduled run starts reads Waits to know whether to send a quiet report when nothing changed ([Verify work](../../verify-work/SKILL.md#when-a-fresh-checker-isnt-needed)).

- Who verifies:
- Plugin maintainer:
- Plugin delivery: installed

### Team Builder

- Type: builder
- Operating guide: team-builder-operating-guide
- Blueprint: no
- Model bot:
- Bot template:
- Plugin version applied:
- Connectors:
- Skills: set-up-team-builder, build-my-team, build-a-bot, write-a-workflow-skill, coach-my-bots, check-my-bots, run-the-weekly-bot-review, apply-a-plugin-update, clean-up-knowledge, retire-a-bot, set-my-writing-voice, explain-how-it-works, triage-work, delegate-work, verify-work, plan-the-work, inform-manager-bot, inform-team-builder, run-review-panel, shared-rules, team-builder-operating-guide

### <Kind of unit> bot

- Type:
- Operating guide:
- Blueprint:
- Model bot:
- Bot template:
- Connectors:
- Skills:

### Handoffs

- <From bot> to <to bot>: <what passes>. How: <how it passes>. Waits: <yes, for what, or no and why>.

## Your workflows

Which skill runs each workflow and for which bot blueprint, where each workflow’s deliverable template lives, the voice skill in use, and the backlog of work worth a skill.

Add one block for each workflow. Runs on names a block under Your team. Template is the location only, never the content: “in the skill”, a Grok Bot Page, or a link plus the connector that reads it. Template owner is filled in when someone else owns it.

- Writing voice skill:

### <Workflow name>

- Skill:
- Runs on:
- Template:
- Template owner:

### Backlog

- <Workflow>: <for one unit or across units>, <how often>, <planned or skipped>.

## Systems of record

For each system: its connector, what it holds, the unique ID that finds one unit, and what it’s the system of record for. How far back to read is set in each workflow skill’s load step, not here.

Add one block for each system, named the way the person names it. Unique ID is what finds one unit there, such as the account ID. How to read is optional. It names which tool to use and the known pitfalls, or no connector.

### <System name>

- Connector:
- Holds:
- Unique ID:
- System of record for:
- How to read:

## Records and logs

Where each unit’s record, drafts, log, and tasks go, what each log records, where reports across units go, the review list folder, the skill notes folder, and the corrections register.

What each log line records is agreed with the person; for sensitive work, keep to IDs and links.

The task list is where each unit’s tasks are tracked and marked done, read and written with its connector.

Finished work is where each finished piece is filed, such as one folder or page per unit, with its name, unit, date, and link. It’s optional: without it, finished pieces are filed in the unit’s record.

Never keep a tool, a note, or a finished file in a folder named build, dist, out, coverage, or target, or in a dot-named cache such as .cache, because a box refresh wipes them. A tool other bots depend on keeps a saved copy in its owner bot's persistent store, and the skill that uses the tool names the bot that restores it.

- Unit record:
- Drafts:
- Unit log:
- Task list:
- Finished work:
- What each log line records:
- Reports across units:
- Review list:
- Skill notes:
- Archive folder:
- Keep window, scratch: 7 days
- Keep window, status lines: 14 days
- Keep window, open tasks: 30 days
- Retired sources:

Drafts is where drafts wait, and it is the log of each draft. What a line records is [Log at draft time](../../write-a-workflow-skill/references/workflow-skill.md#log-at-draft-time).

The archive folder is where Archive findings are moved. Nothing is deleted. The keep windows are the defaults, and a team can change each number. A status line carries a calendar date. What a Retired sources line means is the [Knowledge check](spec-check/README.md#knowledge-check). Leave Retired sources empty until a team names one.

### Inputs

Every input a bot reads is one line here. A line names the input and where it lives. A line with nothing on it is not an input. A library skill names an input on a line that begins with `Input:`.

- <Input name>: <where it lives>

### Corrections register

One row for each correction that should hold next time, in the person's team spec. Copy this heading and the empty table. Add a row there only after a correction is recorded. This template has no rows.

| Correction | Date first seen | Times seen | Enforcer type | Where enforced |
| --- | --- | --- | --- | --- |

Correction is the rule in one line. Date first seen is the calendar date it was first recorded, with the year, such as 3 October 2026. Times seen is how many times it has been recorded, and it starts at 1. The corrections register owns that count. Enforcer type and Where enforced are copied from the approved update. Enforcer type comes from its Enforced by line, and Where enforced comes from its Lands in line. [Verify work](../../verify-work/SKILL.md#enforced-by) defines that line. The audit part of Run the weekly bot review adds a row for a confirmed draft-against-sent difference. Coach my bots adds a row for a skill change, except the audit-row exception in Run the weekly bot review.

## Routines

Saved here only. The bot that runs a routine creates or changes the live routine from this text, in its own chat, after a yes. The weekly check compares each live routine with this section.

One block per routine. The heading is the bot and the routine’s name. Trigger is the schedule. Runs per week is how many times it runs in a normal week, counted from the trigger, such as 5 for once each weekday. For an event trigger, write about how many, and where the number came from. The weekly bot review checks it. Skill is the one skill that routine runs. Delivers to names who each run delivers to: the person, or the bots that read the dated files it writes. It sits above Prompt, never inside the prompt. Prompt is one line naming the skill: `Run <Skill name>[, <part> part].`, with no extra steps and no repeated guide read (profile fact 3 already directs every bot to read its operating guide and Shared rules before any task). Fans out to is optional. Fill it when one run starts other bots, by message or by a dated file they read, with how many bots one run starts, a number such as 12 or a range such as 4 to 12 when it varies by day, and which skill they run. The weekly bot review multiplies the top of the range by Runs per week. Relayed by is optional. Fill it with the other bot's routine, such as the morning kickoff, when this routine works from the dated file that routine writes. Otherwise write none and the reason, or leave the line out. Copy a block for each routine.

### Team Builder: Knowledge cleanup

- Trigger: Weekly, starting 4 hours before the weekly bot review, in the home time zone from Your role; flexible, never late
- Runs per week: 1
- Skill: clean-up-knowledge
- Delivers to: the person, in their chat with Team Builder, and weekly review prep, which reads the list
- Prompt: Run Clean up knowledge, list part.
- Relayed by: none, this routine starts on its own schedule

### Team Builder: Weekly audit

Include this block only when the team spec lists a bot that drafts outgoing messages (`Default: off`). Omit it otherwise so Check my bots does not treat its absence as a spec-vs-live mismatch.

- Trigger: Weekly, starting 3 hours before the weekly bot review, in the home time zone from Your role; flexible, never late
- Runs per week: 1
- Skill: run-the-weekly-bot-review
- Delivers to: the person, in their chat with Team Builder, and weekly review prep, which reads the pairs
- Prompt: Run Run the weekly bot review, audit part.
- Relayed by: none, this routine starts on its own schedule

### Team Builder: Weekly review prep

- Trigger: Weekly, starting 2 hours before the weekly bot review, in the home time zone from Your role; flexible, never late
- Runs per week: 1
- Skill: run-the-weekly-bot-review
- Delivers to: the person, in their chat with Team Builder
- Prompt: Run Run the weekly bot review, prep part.
- Relayed by: none, this routine starts on its own schedule

### <Bot name>: <Routine name>

- Trigger:
- Runs per week:
- Skill:
- Delivers to:
- Fans out to:
- Prompt:
- Relayed by:

## Kept elsewhere, not here

The spec holds only what Grok Bot doesn't already keep, and points to the rest:

- Each workflow’s steps and its “you review this” marks: the workflow skill.
- Rules about what needs a yes, and decisions that stay with the person: each bot type’s operating guide, a skill in your library, and for a rule that must never be broken, the person’s Auto-review rules in Settings too.
- A kind of bot’s operating guide and skills: its operating guide skill and the Bot template its model bot shared.
- The live routine on the bot is created from the Routines section. A routine is saved only from that section.
- How far back a workflow reads: that workflow skill’s load step.
- What’s connected: the connectors.
- How the bots write: the writing voice skill.
- What each Team Builder skill does: the skill descriptions in the plugin.
