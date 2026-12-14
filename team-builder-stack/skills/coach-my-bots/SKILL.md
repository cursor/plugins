---
name: coach-my-bots
description: "Use when a bot got something wrong or work changed; updates the skill, guide, or spec."
---

# Coach my bots

**Type:** workflow skill.

Team Builder Stack · version 0.28.0

Update the single home that holds what changed, then any skill depending on it.

## Steps

1. Read the team spec and [principles](../explain-how-it-works/references/principles.md).
2. Ask what changed (short multiple-choice unless stated) and wait: bot got something wrong, session review, add a skill, system or tool changed, cross-bot rule, voice changed, unit started or ended, new specialist or manager bot, put a workflow on a routine, or find work worth a skill.
3. Run [Check my bots](../check-my-bots/SKILL.md) only on involved bots and skills before changing anything (for session reviews, only after findings name them and only if this bot saves).
4. **Propose the change** (general rules only; unit facts stay in unit records or bot memory; every proposed fix carries `Enforced by` and `Single home` per [Verify work](../verify-work/SKILL.md#enforced-by) or is not proposed):
   - **Bot got something wrong:** Open output and source; find the broken step. Propose fixes in order: (1) field or check, (2) sharper outcome or worked example, (3) guidance rule only when neither works. Offer to prune redundant rules one at a time. Fix wrong-source issues in `Systems of record`; edit templates where they live (draft suggestions for external owners); lift multi-skill rules into one standard skill ([workflow-skill.md](../write-a-workflow-skill/references/workflow-skill.md#standard-utility-or-workflow-specific)).
   - **Session review:** Skip in one sentence if short, smooth, or nothing belongs in a skill. Otherwise run one fresh subagent on the chat for quoted evidence of failures, delays, or repeat corrections, sorting into **Proposed** (skill, 1-2 line edit, reason), **Dropped** (one-offs or already covered, with reason), and **Later** (new skill or bot). Note self-edits. Follow [Shared rules](../shared-rules/SKILL.md)' Memory and how I work rule (wait for yes if this bot saves; else send via Inform Team Builder and skip steps 5-6).
   - **Add a skill, voice, unit, or retire:** Reuse library skills first or run [Write a workflow skill](../write-a-workflow-skill/SKILL.md) (named per [Naming a skill](../write-a-workflow-skill/references/workflow-skill.md#naming-a-skill)); run [Set my writing voice](../set-my-writing-voice/SKILL.md), [Build a bot](../build-a-bot/SKILL.md), or [Retire a bot](../retire-a-bot/SKILL.md).
   - **System or tool changed:** Verify read-only, update `Systems of record`, and propose the smallest edit to any step naming the old tool.
   - **Cross-bot rule:** Test on one bot first via its type operating guide or shared skill. Rules needed every turn before reading guides also become a short profile fact after a second yes (sent per bot naming replaced fact number and text, requesting exact read-back; keep 3-4 facts). For rules that must never be broken, draft plain-English Auto-review rule suggestions for the person to confirm on a card or add in Auto-review rules in Settings.
   - **Put a workflow on a routine:** Once proven by hand, follow [Waiting on something](../write-a-workflow-skill/references/workflow-skill.md#waiting-on-something) (moving Weekly review prep with the weekly review if it moves; add Load's cheap check only when rewriting a skill).
   - **Find work worth a skill:** With permission, split past chats and records into 2-3 date slices (one fresh subagent each), keep patterns seen in 2+ slices, confirm, and add to Your workflows backlog with no unit facts.
5. Fill every touched step and spec field (never blank) and run the spec check ([spec check reference](../build-my-team/references/spec-check/README.md#check-a-draft)) with the person's rules file when one exists. Fix every line it flags before you save. Blind-grade old vs new on one example when multiple bots share the skill. Wait for a yes on a one-line summary per change, save spec first then skill or bot with a dated backup ([Write a workflow skill](../write-a-workflow-skill/SKILL.md#steps) step 9; plugin suggestions go via [Run the weekly bot review](../run-the-weekly-bot-review/SKILL.md#review-part)), update the corrections register (skipping existing audit rows per [Run the weekly bot review](../run-the-weekly-bot-review/SKILL.md#comparison)), and verify the saved version with [Verify work](../verify-work/SKILL.md).
6. Run each changed skill once on a safe example and wait for the person's review.

**Reply.** What changed, where, and what was left alone and why (or Proposed/Dropped/Later lists for a session review, or one sentence when nothing belonged in a skill).

## What good looks like

- Check: at most 250 words (target under 150 words outside a session review, or one sentence when nothing belonged in a skill).
- Names what changed, where, and what was left alone and why (or Proposed/Dropped/Later); every proposed fix carries `Enforced by` and `Single home`.
- Wrong: saved before yes, bot applies an edit Shared rules says to send, one-off proposed, plugin copy edited, unit fact in shared file, blank field, or missing Enforced by / Single home.

## Team spec

Reads: Your role, Your team, Your workflows, Systems of record, and Records and logs, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

The person writes: "We moved our meeting notes to a new tool last week."

> I confirmed the notes connector reads the new tool and found last week's Account A notes. One line under Systems of record names the old tool, so updating it covers most skills. Enforced by: a required field, the Systems of record line. Single home: Systems of record. reuse: the team spec.
>
> Account research also names the old tool in its Change log step; I'd update it to read the notes tool from the team spec. Enforced by: an example, that step. Single home: that step. reuse: Account research skill.
>
> Apply both, or change one?
