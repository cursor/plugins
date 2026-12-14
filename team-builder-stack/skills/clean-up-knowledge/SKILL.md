---
name: clean-up-knowledge
description: "Use when bot knowledge may be stale or before weekly review; lists archive, repoint, or ask."
---

# Clean up knowledge

**Type:** workflow skill.

Team Builder Stack · version 0.28.0

Keep every input bots read clean, current, sourced, and indexed (knowledge work only; never changes code). Produce one numbered list and move, repoint, or forget nothing until the person says yes. Archive always moves files to the team spec's archive folder; never delete a file.

## The four tests

- **Clean:** no dead proposal, old draft, backup, or scratch file on reading paths; retired sources follow [Knowledge check](../build-my-team/references/spec-check/README.md#knowledge-check).
- **Current:** inside team spec keep windows; status lines carry calendar dates (never `today`, `this week`, or `currently`).
- **Sourced:** every fact and task traces to a live system of record; flag facts contradicted by newer records.
- **Indexed:** every library skill `Input:` line is listed under Inputs in the team spec, and every listed line opens.

## Labels

- **Archive:** move to the archive folder (never delete).
- **Repoint:** point at the live source.
- **Question:** person decides (proposals are always Question; outdated personal facts in memory stay Question).
- **Memory: remove:** duplicate or superseded fact, contradicted fact (cite source), or retired-bot fact.
- **Memory: refresh:** missing or drifted setup fact (never reword setup facts; Team Builder fixes them via Build a bot).
- **Urgent:** skill note meeting [Run the weekly bot review](../run-the-weekly-bot-review/SKILL.md#repeat-threshold).

## Script and judgment

The spec check ([Knowledge check](../build-my-team/references/spec-check/README.md#knowledge-check)) flags deterministic issues without judging whether proposals are alive. A fresh checker spot-checks 5 to 10 facts against reopened live sources and also leaves proposals as Question.

## Steps

1. **Load.** Read this skill, team spec (Archive folder, keep windows, Retired sources, Inputs), review list folder, and skill notes folder, copying steps into the run checklist. On routine-started runs (skipped when person-started), run one quick read per source for Knowledge check or Label changes (unreadable sources count as a change); if nothing changed, log one line in the review list folder's run log and stop.
2. **Do the work.** Run the requested part: [List part](#list-part), [Review](#review), [Apply](#apply), or [On request](#on-request). If `Routines` lacks a `clean-up-knowledge` block (person-started chat only), show the block from [Team Builder setup](../set-up-team-builder/references/team-builder-setup.md#routines) for a yes, write it into Routines, and hand off through Team Builder's own chat (never from a routine per [Delegate work](../delegate-work/SKILL.md#scheduled-runs)) to create the live routine if none exists.
3. **Verify.** From this bot's own turn, run [Verify work](../verify-work/SKILL.md) with the claims list, spec check output, and 5 to 10 fresh spot-checks (Apply for memory uses a labeled self-review as below).
4. **Record.** File the list as `knowledge-<date>` in the review list folder and add one run-log line (never write the weekly decision list here).
5. **Hand off.** List (routine-run) goes to the person in this bot's chat (never messaging other bots directly from the routine); Weekly review prep reads the filed file. Review and Apply run in chat and reply to Team Builder (waking it when it is waiting on the reply). On request replies in this chat.

## List part

Read only. Run the spec check ([Knowledge check](../build-my-team/references/spec-check/README.md#knowledge-check)) across reading paths, include its output, check contradicted facts and proposals (always Question, never Archive by filename alone), and write one numbered list with a `Claims` heading listing every fact, number, date, and time with its link or query.

## Review

Read only on this bot's own memory when Team Builder asks (no bot reads or edits another bot's memory; skip memory edits on Team Bots; leave health, money, family, and private life alone). Target ~10 profile facts (keep all 3 setup facts and personal facts unless asked). Check against spec, operating guide, and task list, and return: labeled removals (exact text + source), setup refreshes, person-fact questions, profile count + whether all 3 setup facts are saved, and a flag if profile count is over 20.

## Apply

Apply only the person-approved list (after weekly review or on-request yes): move Archive items to the archive folder (never delete), repoint Repoint items, and skip Question items. For memory, match exact text (including any `[note] ` prefix), forget removals, refresh setup facts by forgetting and re-saving exact text, and skip unfound items. Open the read-back with "Self-reviewed, not independently checked" ([Verify work](../verify-work/SKILL.md#when-a-fresh-checker-isnt-needed)), state it rests on the person's acceptance of exact text, word counts as this bot's own report (e.g., "I report 18 facts before and 15 after"), confirm all 3 setup facts, and list every skipped item verbatim.

## On request

Any bot in its own chat for its knowledge list or memory, using the same labels and showing the list before changing anything.

## What good looks like

- One numbered list with valid Labels, a `Claims` section linking every fact/number/date/time, spec check output, and 5 to 10 fresh spot-checks.
- Nothing moved, repointed, or forgotten before a yes; Archive moves (never deletes); proposals stay Question.
- Wrong: file deleted, proposal treated as dead, undated relative status word, unsourced fact, or memory edited before yes.

## Template

```markdown
# Knowledge list, <date of the run>

1. **<Archive, Repoint, Question, Memory: remove, Memory: refresh, or Urgent>.** <what>. <where it sits>. Source: <link or query>.

## Claims

- "<fact as stated>": <link or query>
```

## Team spec

Reads: Your role, Your team, Your workflows, Systems of record, and Records and logs, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

> 1. **Archive.** Scratch notes from 2 January 2026 sit on drafts path (keep window 7 days). Source: drafts folder.
> 2. **Question.** File named proposal-renewal; left untouched for your call.
> 3. **Repoint.** Research skill names retired notes system; live source is account page.
> 4. **Memory: remove.** "Renewal is in March." Record says April. Source: account page.
>
> ## Claims
> - "Scratch notes from 2 January 2026": drafts folder.
> - "keep window 7 days": Keep window, scratch, in team spec.
> - "Renewal is in March": quoted memory fact vs account page.
