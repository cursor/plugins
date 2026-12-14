---
name: plan-the-work
description: "Called by Do the work in a plan-first skill or on a plan ask; shows stages and stops for a yes."
---

# Plan the work

**Type:** utility skill.

Team Builder Stack · version 0.28.0

Fit a skill's split and limits to the run in front of the bot ([Dynamic orchestration](../explain-how-it-works/references/principles.md#dynamic-orchestration)). Show every plan per [When a Page can't be made](../explain-how-it-works/references/principles.md#when-a-page-cant-be-made), let the person revise it, and build only after their yes.

Only skills marked `Plan-first: yes` call this before building (in chat and on scheduled runs); skills without that marker run straight through inside their limits and note what was left out. Work no skill covers gets a plan only when the person asks for one. Keep plans small, run a few helpers at a time (saying why on the plan if more are needed), and write one file per helper using shared output fields.

## Steps

1. **Load.** Read the calling skill's default pattern, limits, unit ID, What good looks like, and work size. If called by a skill without `Plan-first: yes` (and not a direct user plan request), write no plan and hand back to run straight through. Otherwise open the calling skill's template when present.
2. **Do the work.** Pick the size, fill the template below, and show the plan per [When a Page can't be made](../explain-how-it-works/references/principles.md#when-a-page-cant-be-made) (on scheduled runs, deliver where the routine's Delivers to names the person, or in the bot's chat with them, and stop until they say yes).
   - **Small:** one unit matching the pattern: one-line plan plus the `For a skill` lines.
   - **Large:** many units or items, beyond the pattern, no skill fits, more helpers at once than normal, or code changes: full plan with stages in the bot's to-do list.
   - **Contract and limits:** Each stage shares one worker contract (skill, guide, and Shared rules by name, brief, piece ID and links only, fixed output fields with source link and not-covered reason, result file in `/workspace/team-builder-stack/runs/<skill, or plan-the-work>/<unit ID>/<date and time>/`, done test). Stop rules: one fix per failed piece by a new worker, at most two rounds; still-failing items are marked not covered; missing tools or down sources follow [Shared rules](../shared-rules/SKILL.md)' Source down rule. Work owned by another bot leaves the plan for [Delegate work](../delegate-work/SKILL.md)'s handoff.
3. **Verify.** A plan made solely from facts the person gave in chat is labeled "Self-reviewed, not independently checked" and verified by their yes. A plan stating facts from sources follows [Verify work](../verify-work/SKILL.md#when-a-fresh-checker-isnt-needed) (and Numbers and claims in [Verify work](../verify-work/SKILL.md#numbers-and-claims)). A yes to a plan never replaces Verify work on what the plan produces.
4. **Record.** Log a line in the unit's log only when the plan departed from the skill's pattern (what changed and why). Put approved stages in the bot's to-do list.
5. **Hand off.** After the person's yes, return the plan to the calling step (or run it via [Delegate work](../delegate-work/SKILL.md) when no skill covers it). Delete the run folder once Record writes the run's record (or after seven days at most for stopped or waiting runs).

## Templates

### A plan

```markdown
**Plan: <Small or Large>.** <why this size, and the pieces for a Small plan>
- For a skill: <deliverable structure, section content, linked sources, open questions>
- Goal and done: <from What good looks like>
- Stages: <ordered; what runs side by side and what waits>
- Subagents: <per stage: how many, a few at a time or why more, waves>
- Code: <none, or what changes and why>
- Run folder: /workspace/team-builder-stack/runs/<skill, or plan-the-work>/<unit ID>/<date and time>/
- Checks: <Verify work after which stages, one check per separate thing>
- Judge: <none, or Run review panel with the person's ok>
- Stop rules: <one fix per failed piece by a new worker; max 2 rounds; not covered, never guessed; missing tool/source follows Shared rules' Source down rule>
- Departures: <differences from the skill's pattern and why, or none>
```

### A worker contract, one per stage

```markdown
**Stage <n> contract.**
- Read first: <skill name, bot's operating guide, Shared rules>; step: <step name>
- Brief: <same for every subagent in this stage>
- Input: <only this piece's ID and links>
- Output fields: <field>, <field>, source link, not covered reason
- Result file: <run folder>/<piece>.md
- Done test: <every field filled and linked, or not covered with reason>; then stop per Delegate work step 2
```

## What good looks like

- The plan is as small as the work allows, approved before any work starts, and names any departure with its reason.
- Every subagent in a stage got the same contract and only its own piece, results combined cleanly, and the run folder is deleted once Record finishes.

## Team spec

Reads: Your team, Systems of record, and Records and logs, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

> **Plan: Large.** Skill reads 5 call notes; this run reads 20.
> - For a skill: one section per objection, then who raised each; 20 call notes linked; open questions: none.
> - Goal and done: every objection linked to its note. Code: none. Run folder: `/workspace/team-builder-stack/runs/find-objections/account-a/2026-10-12-0900/`.
> 1. Read: 4 subagents per wave (5 waves), shared contract returning objection, speaker, date, source link, not covered reason.
> 2. Combine by objection and deduplicate. 3. Verify work checks each objection against its note.
> Stop: 1 fix per failed note, max 2 rounds. Judge: none. Departure: 20 notes instead of 5 because you asked for all of them.
> Change any line or say yes to start.
