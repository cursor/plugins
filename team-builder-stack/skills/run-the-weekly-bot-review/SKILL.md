---
name: run-the-weekly-bot-review
description: "Use when the weekly bot review is coming up or active; builds one decision list and applies yeses."
---

# Run the weekly bot review

**Type:** workflow skill.

Team Builder Stack · version 0.28.0

Build one numbered decision list for the weekly bot review and apply only what the person approves in chat (during or after the meeting). Knowledge cleanup runs first, Weekly audit (when on) runs next, and Weekly review prep drafts the review pack to a dated file and posts the summary and Needs you items in the person's chat with Team Builder without messaging other bots from the routine. Asking each bot for its weekly report happens from Team Builder's own chat once the person replies; applying changes happens only after a yes.

## Steps

1. **Load.** Read this skill at its path, the team spec (Weekly bot review under Your role; review list, skill notes, and corrections register under Records and logs), [Team Builder setup](../set-up-team-builder/references/team-builder-setup.md), the latest `knowledge-` and `audit-` files in the review list folder, and last week's review list if present. Copy this skill's steps into the run checklist (keeping skipped steps with reasons).
2. **Do the work.** On the scheduled run, draft the review pack without waiting or messaging other bots. When the person replies in chat (or asks), ask the bots and fold in replies. When the person answers the decision list, run [Review part](#review-part).
3. **Verify.** Run [Verify work](../verify-work/SKILL.md) on the decision list before showing it and wait. Each applied in-team file edit gets one script check ([Verify work](../verify-work/SKILL.md#when-a-fresh-checker-isnt-needed)): approved text matches byte for byte in every `Lands in` target and diff against its dated backup shows nothing else changed (fall back to full Verify work if the script fails or cannot run).
4. **Record.** File the decision list and answers in the review list folder; file generic skill notes under each bot's name with no unit facts.
5. **Hand off.** Prep posts the link per the routine. Review messages each bot only what it applies from this chat (waking it when waiting on confirmation) and reports what changed.

## Prep part

Run by Weekly review prep. Draft only; change nothing. On the scheduled run, work through a, b, and d into today's dated file (or update it), post the summary and Needs you items (or only what changed) in Team Builder's chat, and stop without messaging other bots ([Delegate work](../delegate-work/SKILL.md#scheduled-runs)). If a source or `knowledge-` file is missing, say so instead of filling from old data. Put Archive and Repoint under Knowledge, Question (including proposals) under Questions, and Urgent under Urgent.

When the person replies to the summary in chat, send one weekly message per bot from this chat (waking each bot so it replies by the Weekly bot review time) asking for: (1) its memory report ([Clean up knowledge](../clean-up-knowledge/SKILL.md#review)), (2) every routine it owns (exact saved trigger, on/off state, prompt text, last run and result; never ask for run counts), and (3) its past 7 days' corrections (one-line generic rule and date, or none) when no accessible transcript covers it. Fold replies into c. Broken connectors go under Urgent.

a. **Check the bots.**

- **Plugin update.** Compare installed version (or synced skill stamps per [Apply a plugin update](../apply-a-plugin-update/SKILL.md#plugin-delivery-and-version-stamps)) with `Plugin version applied`. If newer, blank, or mismatched, add Apply a plugin update under Plugin update (person's overlapping edits win and go back via Review part's plugin suggestion).
- **Routine health and cost.** Flag failed or stalled runs, non-home time zones, bad one-line prompts, and spec-vs-live drift. Count scheduled runs per week from the saved trigger (label as ceiling); show event and quiet runs only from run logs (else `not confirmed`); count self-deleting check-backs per bot. For a routine with `Fans out to`, count runs per week times the bots one run starts (the top of a range, labeled as ceiling), and flag a fan-out whose started skills have no cheap check in Load. Flag schedules over 3 times a day, triggers on busy channels, or multi-daily routines whose logs show mostly quiet runs, proposing pauses or wider schedules first when usage is high.
- **Full check, missing bots, memory flags.** Run read-only [Check my bots](../check-my-bots/SKILL.md) (skip interview, save nothing) against [principles](../explain-how-it-works/references/principles.md), draft missing-bot proposals, and leave Memory flags waiting for bot replies (using [Clean up knowledge](../clean-up-knowledge/SKILL.md#review)'s over-20 flag once in).

b. **Gather feedback and wins.** Pull the week's skill notes, listed transcripts, chat corrections, and held [Inform Team Builder](../inform-team-builder/SKILL.md) messages (failed runs or wrong writes go under Urgent; others under Skill updates). When Weekly audit is on, read the latest `audit-` file (if missing, say so and grade nothing), grading only confirmed pairs and pointing to it for unmatched marks. Run the spec check's corrections register report on the team spec ([spec check reference](../build-my-team/references/spec-check/README.md#corrections-register-report)) to apply [Repeat threshold](#repeat-threshold), [Shared-rule promotion](#shared-rule-promotion), and guidance-row age math. Turn wins into worked examples. Run any library skill's Weekly refresh (including Writing voice) from the audit file without searching sent mail.

c. **Fold in bot reports.** Wait until replies arrive after the person replies in chat. Label bot-private read-backs "Self-reviewed, not independently checked" ([Verify work](../verify-work/SKILL.md#numbers-and-claims)). Update Memory flags and Memory, propose any rebuilt spec Routines section ([Check my bots](../check-my-bots/SKILL.md#steps)), and apply [Shared-rule promotion](#shared-rule-promotion). Unreplied bots roll to next week as not confirmed; skip memory removals on Team Bots.

d. **Build the review page.** One numbered decision list. Sections: Urgent, Team, Plugin update, Skill updates, Knowledge, Memory, Questions. Each skill update carries current text, new text, `Lands in` (source of truth, pointer, or conflict), `Enforced by`, and `Single home` ([Verify work](../verify-work/SKILL.md#enforced-by)). Under Skill updates, include the `Guidance only` list produced by the spec check's corrections register report on `/workspace/team-builder-stack/team-spec.md` (each `guidance` row with its age in whole days, or `age not confirmed` for invalid or future dates; `none` when empty; missing notice if the register is absent; non-guidance rows omitted).

## Repeat threshold

Repeat threshold is 2 (`Times seen` on the corrections register, for still-open rows where `Where enforced` is blank or `none`): 1 stays Watching (unless wrong write or failed run); 2 goes under Skill updates; 3+ goes under Urgent instead of Skill updates. Cross-bot repeats follow [Shared-rule promotion](#shared-rule-promotion). Only the feedback step applies this section.

### Shared-rule promotion

A correction seen in two or more bots goes under Skill updates as a shared-rule candidate written as one principle, with bots and dates as evidence and each incident kept as an eval case, waiting for a yes.

## Audit part

Run by Weekly audit; when off, grade nothing. Read the Drafts line under Records and logs ([Log at draft time](../write-a-workflow-skill/references/workflow-skill.md#log-at-draft-time)).

### Confirmed deliveries

Grade a draft only when a delivered version is found (sent email, sent chat message, shared file, or a used mark from last week's unmatched list). Never grade unsent drafts or unmarked items.

### Pairs

Pair a draft with a sent version only when recipient type and send timing both match, never on purpose or wording alone. List live presentations and unconfirmable items on the unmatched list (capped in Drafts-line order). Write pairs and unmatched items to `audit-<date>` in the review list folder, checked with [Verify work](../verify-work/SKILL.md). The person marks unmatched items used or not used only there; unmarked or not-used items drop, and used items enter next week's grading.

### Audit caps

Defaults: 5 pairs per bot per week, 15 overall per week, 5 unmatched items; floor of 1 pair per bot that has one (prioritizing bots ungraded for 2 weeks if the floor exceeds the cap), then fill remaining slots by outside-team recipients, bots with open repeats, and largest edits. Record overrides on Weekly bot review under Your role.

### Comparison

For each selected pair, a fresh checker lists each cut, rewrite, or addition against the delivered (or marked-used) version and records it on the person's corrections register prefixed with `Bot: <bot name>.`, starting `Times seen` at 1 (incrementing on repeat) with `Enforcer type` and `Where enforced` set to `none` until approved. Coach my bots skips rows this audit already wrote for that pair.

## Review part

In chat (during or after the meeting), take answers by number (yes, change, or skip):

- **Unmatched:** recorded in the audit file only; do not grade marks in this review, and once recorded do not list the item as still waiting.
- **Team / Plugin update:** run [Build a bot](../build-a-bot/SKILL.md) (one at a time) or [Apply a plugin update](../apply-a-plugin-update/SKILL.md) for approved items.
- **Plugin skills:** never edit local plugin copies. Draft a generic suggestion (skill, current text, proposed text, reason; no unit facts). Send via [Delegate work](../delegate-work/SKILL.md) if `Plugin maintainer` is a bot, or give the person the text to send.
- **Skill updates:** keep one dated backup per changed file; run the spec check ([spec check reference](../build-my-team/references/spec-check/README.md#check-a-draft)) with the person's rules file when one exists. Fix every line it flags before you save. Apply approved general-rule edits to every `Lands in` target (routing plugin skills as above), fill `Enforcer type` and `Where enforced` on existing audit register rows without adding or incrementing rows, and verify via Step 3's script check (full Verify work for routine read-backs; script text-match + "Self-reviewed, not independently checked" for profile fact read-backs; setup facts change via Build a bot).
- **Knowledge / Memory / Questions:** run [Clean up knowledge](../clean-up-knowledge/SKILL.md)'s Apply part for approved Archive (move, never delete) and Repoint items; message each bot its approved memory removals and refreshes by exact text and pass back its labeled "Self-reviewed, not independently checked" read-back; send Question answers and approved `Done when` lines to owning bots. Record every decision on the review list.

## What good looks like

- Check: at most 250 words (chat summary).
- Check: sections in order: Urgent, Team, Plugin update, Skill updates, Knowledge, Memory, Questions.
- Prep changes nothing, uses the knowledge list and confirmed audit pairs within Audit caps, applies Repeat threshold via the corrections register report, and includes current text, new text, Lands in, Enforced by, Single home, and Guidance only age rows.
- Wrong: a fix is applied while drafting, a missing source is filled from old data, a plugin suggestion carries unit facts, memory changes before a yes, a file is deleted, a proposal is treated as dead, an update lacks Enforced by or Single home, a guidance row is omitted, or an unsent draft is graded.

## Team spec

Reads: Your role, Your team, Your workflows, Systems of record, and Records and logs, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

> The review pack is drafted. Audit graded 2 confirmed pairs; 1 unmatched item is in the audit file. Weekly bot reports are still to come.
>
> 1. **Urgent.** Notes connector failed its read this morning.
> 2. **Team.** One proposed owner bot with evidence (waits for yes).
> 3. **Plugin update.** Installed plugin is newer than team spec (waits for yes).
> 4. **Skill updates.** Account research, step 2: current text, new text (Account A Mon, Account B Wed). Lands in: Account research (source of truth). Enforced by: a required field, the step names its source. Single home: Account research step. reuse: Account research skill. Guidance only: none.
> 5. **Knowledge.** One Archive item from knowledge list (scratch file past keep window).
> 6. **Memory.** Still to come.
> 7. **Questions.** 2 proposed Done when lines for Account A open tasks; proposal stays Question.
>
> Needs you: reply here when you want each bot asked for its weekly report. Nothing changed yet.
