# The workflow skill template

Write every workflow skill in this shape, with the person. Its deliverable template lives in one place, chosen by the person:

- **In the skill itself** (default when none exists yet). Draft under a `Template` heading at the end of the skill, started from [template.md](template.md), and offer to move it to their system of record later.
- **In Grok Bot as a Page,** named by its title (such as a morning brief template).
- **In the person's system of record,** such as a Notion page or a Google Doc. Hold only the link and the connector that reads it, never a copy. Record the owner next to the link when someone else owns it, and test that the connector opens the link before saving.

The Load step reads the template fresh each run so edits where it lives are picked up. If the template moves, change only the skill's `Template` section.

## Interviewing for a workflow

Ask about one real, recent run, step by step, in the person's words. Follow their lead and skip what they already told you.

- **Steps.** Short names in order, only the steps done today (a new idea is a later change). Ask whether each step is procedural or creative. A creative step (such as a campaign concept) offers options, the case against each, and questions for the person to choose; it gets a template only if its output has a fixed format, otherwise examples and what good looks like.
- **What good looks like.** Read one or two past pieces they are proud of and one that went less well, name what made the good ones work, and confirm each point.
- **Templates and standards.** Where each step's template or standard lives today and who owns it. Link a template someone else owns without editing it; when a run finds a gap, draft a suggested change for the person to send its owner.
- **Inputs and systems of record.** What each step reads, how far back, and which system settles each fact when two disagree. Verify with one read-only lookup on a real record.
- **Review points.** Steps the person reviews themselves before the bot continues, now and after a month of good runs (for example, reviewing a deck before taking it to their manager). Outside sign-offs happen outside the workflow.
- **Cadence and triggers.** What starts it, how far ahead, and runs per week (every run and test spends usage, so pick the widest schedule that meets the deadline). Recommend only triggers available for the tool; see the [Routines help page](https://docs.grok.com/grok-bot/skills-routines-and-automations). Default trigger order when work starts on an event: (1) a tool trigger where one exists, (2) a message the tool posts in a connected app, (3) a schedule (at most every 5 minutes). Email triggers work only for mail sent to the bot's own inbox, not the person's; don't rely on a direct message in a connected app to start a routine. For calendar-dependent timing (such as a working day of the month), run a daily routine that checks the calendar first. For a scheduled plan-first skill, ask about a review time as `Plan-first or not` says.
- **Many things or one.** Whether each item carries its own history (its own bot) or sits in a queue one bot owns (such as tickets), and when an item grows into its own bot.
- **Sensitive data.** What never leaves its system for drafts, logs, memory, or the team spec (such as pay or confidential terms), and what the log keeps (such as IDs and links). Confidential work follows [Personal bots and team bots](../../build-a-bot/references/operating-guide.md#personal-bots-and-team-bots).
- **Who receives the output,** what waits for a yes, and where it goes. Outgoing messages follow [Shared rules](../../shared-rules/SKILL.md)' Act on a clear instruction rule.
- **What the bot must never do** in this workflow.
- **Ask first, or draft first.** Whether the bot asks a few discovery questions first (such as for a weekly 1-1 draft) or takes a first pass for review.
- **Plan-first or not.** Record whether the skill runs [Plan the work](../../plan-the-work/SKILL.md) before building, whatever the size and on scheduled runs too, showing the plan per [When a Page can't be made](../../explain-how-it-works/references/principles.md#when-a-page-cant-be-made) and building only after the person's yes per [Human judgment](../../explain-how-it-works/references/principles.md#human-judgment)'s Plans bullet (for example, planning each customer deck before building slides). A skill not marked plan-first runs straight through and never stops for a plan. For a scheduled plan-first skill, ask if each run should deliver its plan at a set review time (set the trigger to that time, set `Delivers to` to the person, and offer a calendar invite added only after a yes).

**Probe vague answers.** Ask for the last real case behind adjectives or "everything" (such as "crisp"). When two sources or answers disagree, ask which wins. Turn workflow overlaps into handoffs.

**Before you write the skill,** check the connectors and examples, then draw and agree the workflow diagram as [Write a workflow skill](../../write-a-workflow-skill/SKILL.md#steps)'s Steps section says.

## Standard, utility, or workflow-specific

Sort material before writing it into a skill:

- **Standard.** A rule more than one workflow follows (such as a brand guideline). One standard skill per guideline, reused from the library; if it lives in the person's system (or another team owns it), hold only the link and connector, read thresholds fresh each run, and never copy or edit it.
- **Utility.** A shared step the plugin ships (such as [Verify work](../../verify-work/SKILL.md)). Call it; never restate it.
- **Workflow-specific.** Needed only by this workflow (its steps, review points, or unique scoring). Keep it in this skill.
- **Check the library first.** Reuse existing skills; propose merging duplicates. If unsure whether anything else uses a rule, ask the person and mark it as a candidate standard until they answer.

Quick test: if this changed tomorrow, how many skills need the same edit? One = workflow-specific; more than one = standard.

## Naming a skill

Every skill states its type on the line under its name, and its name and description follow that type. Check that the name is free in the library.

- **Workflow skill.** Does one job end to end. Name: a verb plus the thing, such as Draft renewal note or Triage inbox. Description: one sentence that starts with “Use when” and the trigger, within its first 60 characters, then says what you get.
- **Standard skill.** A rule other skills follow, such as the writing voice or a company’s compliance or brand guideline. Name: the guideline’s own name, in the company’s words, such as Writing voice, Compliance guidelines, or Brand voice, with no added suffix. Description: one sentence that starts with “Follow whenever” and what it covers, within its first 60 characters, then says where its source lives.
- **Utility skill.** A step that workflow skills call. Name: an explicit verb, plus the thing when the verb alone doesn’t say exactly what it does, such as Delegate work or Verify work. Description: one sentence that starts with “Called by” and the step that calls it, within its first 60 characters, then says what it checks or does.

Keep each description to one sentence under 120 characters, trigger first, with no em dash or en dash.

## The five steps

1. **Load.** Read this skill at its path at the start of every pass (reworks and fixes included), copy its steps into the run checklist (keeping skipped steps with reasons), open the template fresh, and reopen current sources for the one unit by its ID. Source beats memory; missing tools or down sources follow [Shared rules](../../shared-rules/SKILL.md)' Source down rule.
2. **Do the work.** Run the person's named steps, look up facts with sources, ask only preferences, delegate cross-bot questions or parallel pieces per [Delegate work](../../delegate-work/SKILL.md), and pause at review points. Plan-first skills run [Plan the work](../../plan-the-work/SKILL.md) first (on schedules too); others run straight through inside their pattern and limits and note what was left out.
3. **Verify.** Run [Verify work](../../verify-work/SKILL.md) from the bot's own turn (never from a subagent) with the claims list and every `What good looks like` point, and wait for its result.
4. **Record.** Save the draft, log it per [Log at draft time](#log-at-draft-time), add a line to the unit's log, and file finished work once (updating that entry on rework). Actions waiting for a yes follow [Human judgment](../../explain-how-it-works/references/principles.md#human-judgment).
5. **Hand off.** Deliver to whoever acts next (the person or owning bot via [Delegate work](../../delegate-work/SKILL.md)), update the task list, run [Inform manager bot](../../inform-manager-bot/SKILL.md) when required, and mark deferred tasks with `Done when: <what> in <where>`.

Each step reads what it needs from the team spec every run, so a tool change is one edit to the spec.

## How to fill each step

- **Load.** Use the team spec's `Systems of record` (unique unit ID) and state how far back this workflow reads in each source (the spec holds no default). Hand on a short summary: record state, recent linked changes, and applicable rules. When a routine, or a message or dated file from another bot's scheduled run, starts the skill, open with a cheap check: one quick read per source for whatever the skill names as a change (including due waits or end-of-day closeouts and anything the starting message names for this run; unreadable sources count as a change and follow [Shared rules](../../shared-rules/SKILL.md)' Source down rule). If nothing changed, open nothing else, follow [Verify work](../../verify-work/SKILL.md#when-a-fresh-checker-isnt-needed)'s No change in a scheduled run (its run log line and no Systems of record write) and, when the starting handoff waits, its Quiet report, then end the run.
- **Do the work.** Start each of the person's steps with one clear first sentence saying what it does, followed by an indented block with plain lines (`Pulls from`, `Uses`, `Produces`, `Needs your review`, plus `Hands to` only when it waits or goes somewhere other than the next step; missing `Hands to` means the next step, no wait). Never leave a written field blank (write `none` and the reason). For plan-first skills, start with [Plan the work](../../plan-the-work/SKILL.md) (structure, section content, sources, open questions) and wait for the person's yes per [Human judgment](../../explain-how-it-works/references/principles.md#human-judgment)'s Plans bullet; that yes never replaces Verify work. Answer likely next questions before showing work; send another bot's fact question via [Delegate work](../../delegate-work/SKILL.md) (scheduled runs follow [Delegate work](../../delegate-work/SKILL.md#scheduled-runs)), finish the turn with that item marked waiting, and fill it in when the reply arrives. For parallel work, write the default pattern (pieces, parallel vs sequential, input/output shape, combine rule, limits); long jobs run as workers per [Delegate work](../../delegate-work/SKILL.md). For outputs read by a person, name the voice skill without copying it.
- **Verify.** Pass [Verify work](../../verify-work/SKILL.md) the draft, claims list (every sourced fact with link or query; missing numbers/dates/times, open wording, or uncited excuses fail), unit ID, this skill, settling sources from `Systems of record`, and every `What good looks like` point. Name each separate check, note guideline version/date when one applies, and state when [Verify work](../../verify-work/SKILL.md#when-a-fresh-checker-isnt-needed) allows a script or labeled self-review and why. Subagents return results and stop; the bot starts Verify work from its own turn. High-stakes drafts may offer [Run review panel](../../run-review-panel/SKILL.md) after Verify work passes (advisory only; never replaces Verify work).
- **Record.** Use `Records and logs`: save the draft where drafts wait, log it per [Log at draft time](#log-at-draft-time), and add a line to the unit's log (what changed, when, linked source, why, respecting agreed sensitive-data limits). File finished work once (name, unit, date, link) and update that entry on later passes.
- **Hand off.** Follow [Delegate work](../../delegate-work/SKILL.md) (waking the receiving bot whenever someone waits on the handoff, and following [Delegate work](../../delegate-work/SKILL.md#scheduled-runs) on scheduled runs) for who replies: delegated work returns to the manager bot; direct asks reply in chat. Update the task list and run [Inform manager bot](../../inform-manager-bot/SKILL.md) when a task finishes, the person changes one in chat, a manager-asked check ends (one handoff), work is blocked, a decision or deadline is at risk, or today's brief is out of date; delegated hand-backs skip a duplicate note except on person chat changes, manager checks, or off-chat person decisions per [Inform manager bot](../../inform-manager-bot/SKILL.md#steps)'s No note bullet. Reopen the marked task and manager note and give their links. Mark deferred tasks `Done when: <what> in <where>` (for example, `Done when: the signed order form in Account A's record`). Because Record runs after Verify, any filed/sent/done claim in Hand off follows [Verify work](../../verify-work/SKILL.md#when-a-fresh-checker-isnt-needed)'s When a fresh checker isn't needed before sending (hold the line or mark it waiting until checked).

## Log at draft time

When a draft is saved, log it on the Drafts line under Records and logs (no new file): purpose, general recipient type (such as customer, manager, or teammate), destination (email, chat, design file, or deck), and open task if any.

## Waiting on something

- **Event trigger or check-back.** Use an event trigger when available. When waiting on a reply or event without one, create a check-back routine in the bot's own chat named after the unit and item (such as `Check back: Account A, signed order form`), reusing any existing routine with that name and deleting it as soon as the wait ends (if deletion hits a limit, follow [Shared rules](../../shared-rules/SKILL.md)' Platform limits and removals rule). Waiting on a meeting the bot joins needs no check-back (its summary arrives when the call ends, an observation the bot made). Use a repeating schedule only when no event trigger exists and the work is not a wait, picking the widest schedule that meets the deadline.
- **Spec first, one-line prompt.** Write each routine in the team spec's [Routines](../../build-my-team/references/team-spec-template.md#routines) section first (trigger, runs per week, `Delivers to`, and one-line prompt `Run <Skill name>[, <part> part].`, keeping steps in the skill). Save routines only from that section; never give a bot a setup that creates routines on its first run.
- **Ownership and creation.** With a manager bot, owner bots get their ask from its morning kickoff's dated file (per [Delegate work](../../delegate-work/SKILL.md#scheduled-runs)) or a trigger and keep no routines of their own unless asked; the first owner bot keeps one routine until there is a manager bot. Routines prepare, draft, and report first; actions waiting for a yes follow [Human judgment](../../explain-how-it-works/references/principles.md#human-judgment). Look up existing routines by name before creating, create paused in the bot's own chat in the home time zone from Your role, ask the person to choose Test once where shown (or check the first scheduled run; don't repeat Test for the same result), and let the person turn it on.

Schedules run at least 5 minutes apart, and deleting a routine can't be undone. Check before relying on single-run routines or unattended routine creation, since neither is publicly documented.

## The skeleton

A proposed change to a workflow skill carries `Enforced by` and `Single home` lines per [Verify work](../../verify-work/SKILL.md#single-home) (naming where the rule, list, definition, or data already lives, then `reuse` or `new home`).

Fill every angle-bracket slot from checked real systems and examples; ask about anything you can't fill that way. Leave `Bans` out when no mistake is costly or irreversible. Keep unit specifics in the team spec and schedules in the routine.

```markdown
---
name: <slug, such as draft-renewal-note>
description: "Use when <what starts it for one unit>; <what it produces>."
---

# <Verb plus the thing, such as Draft renewal note>

**Type:** workflow skill.

<One or two sentences on what the finished work does for its reader.>

Runs for one <unit> at a time, found by its ID. Pauses for review at: <steps>.

Before drafting: <ask these few questions first, or take a first pass for review>.

Plan-first: <yes, runs Plan the work and waits for a yes per When a Page can't be made, scheduled runs included; or no, runs straight through inside its pattern and limits>.

## Habits

- <One habit, one line.>

## Examples

<One or two worked examples from real work, with made-up names.>

## Bans

- <Only where a mistake is costly or irreversible, with why; otherwise omit.>

## Steps

1. **Load.** Read this skill at its path and copy its steps into the run's checklist.
   Pulls from: the team spec and <the unit's record and recent sources>
   Uses: <template connector and opening-check connector, or none and why>
   Produces: the checklist for this run, including any skipped step and its reason
   Needs your review: none, nothing is decided yet
   <If started by a routine or by another bot's scheduled run: cheap-check change criteria (including anything the starting message names) and one quick read per source; unreadable sources count as a change; if nothing changed, follow Verify work's No change in a scheduled run (run log line) and its Quiet report when the starting handoff waits, then stop. Omit if only person-started.>
   Read the team spec, open the template fresh per Template below, and reopen <the unit's record and recent sources> by unique ID back to <lookback> for this <unit> only. Source beats memory; missing tools or down sources follow Shared rules' Source down rule. Keep skipped steps listed with reasons.
2. **Do the work.** Look up every open question of fact and draft the work in the person's steps.
   Pulls from: the sources opened in Load
   Uses: <the connectors the steps name, or none and why>
   Produces: the draft
   Hands to: Verify, and it waits where a step says so
   Needs your review: <steps needing review, and the plan when plan-first, or none and why>
   <If plan-first: run Plan the work first, scheduled runs included, and build only after the person approves the plan per When a Page can't be made; that yes never replaces Verify. Omit otherwise.>
   Ask only preferences (short choice); never go ahead on an unchecked fact. Answer likely next questions. Send cross-bot fact questions per Delegate work (and Scheduled runs on a schedule), mark waiting, and fill in when answered. Default split: <pieces, parallel vs sequential, return shape, limit>. Long jobs run as workers per Delegate work. If bigger than the pattern covers, do what it covers and list what was left out (unless plan-first).
   1. **<Short name>.** <What this step does, in the person's words.>
      Pulls from: <the record or source, or none and why>
      Uses: <the connector, or none and why>
      Produces: <what this step produces, or none and why>
      Hands to: <who acts next, and whether it waits, or none and why>
      Needs your review: <what they review, or none and why>
   2. **<Short name>.** <What this step does, in the person's words.>
      Pulls from: <the record or source, or none and why>
      Uses: <the connector, or none and why>
      Produces: <what this step produces, or none and why>
      Needs your review: none, this step runs on without a review
3. **Verify.** From this bot's own turn (never from a subagent), run Verify work with the claims list and wait for it. Proposed changes carry a Single home line per Verify work.
   Single home: <where the rule, list, definition, or data already lives>. reuse: <path>
   Pulls from: the draft, the <unit>'s ID, and <the sources that settle each fact>
   Uses: none, Verify work starts the checker
   Produces: a pass or fail for each point, with a reason
   Hands to: Record, and it waits for the checker
   Needs your review: none, the checker grades this
4. **Record.** Save the draft and add a line to the <unit>'s log.
   Pulls from: the checker's result and <where drafts wait>
   Uses: <the connector for the log, or none and why>
   Produces: the saved draft and the log line
   Hands to: Hand off, and anything that needs a yes under Human judgment waits
   Needs your review: <any action waiting for a yes under Human judgment, or none and why>
   Log the draft per Log at draft time.
5. **Hand off.** Send the result to whoever acts next and mark finished tasks done.
   Pulls from: the saved draft and <the task list>
   Uses: none, Delegate work sends the message (following Scheduled runs on a schedule)
   Produces: the handoff and the closed tasks
   Hands to: <the person, or the bot that owns the next step, and whether it waits>
   Needs your review: none, unless a send still needs a yes
   Reopen the marked task and manager note and give their links. Mark deferred tasks `Done when: <what> in <where>`. Filed/sent/done claims follow Verify work's When a fresh checker isn't needed and wait for Numbers and claims when a fresh check applies.

## What good looks like

- <What the person said good looks like.>
- Leads with the outcome; bans only where costly, each with its reason.
- Every fact has its link; nothing needing a yes under Human judgment ran without one.
- Finished tasks are marked done with links; deferred tasks have `Done when` lines.

## Template

<Choose one only:>

<In this skill: template started from the template skeleton and real examples.>

<Or a Grok Bot Page: named by title. Don't copy it here.>

<Or a link: <name>, read with its connector. Link: <link>. Don't copy it here.>
```
