---
name: run-review-panel
description: "Called by a skill after Verify work on a high-stakes draft; reviewers advise and you pick edits."
---

# Run review panel

**Type:** utility skill.

Team Builder Stack · version 0.28.0

A panel advises; it never replaces [Verify work](../verify-work/SKILL.md), which still checks facts. Reviewers advise, a separate judge merges what they say, and the person picks the changes ([Procedure and perspective](../explain-how-it-works/references/principles.md#procedure-and-perspective)).

## Steps

1. **Set it up** with the person: the draft, purpose, 3 to 5 named reviewers or roles (one marked decision maker), a 4 to 7 point rubric started from [Default rubrics](#default-rubrics), and unit-scoped sources found by unique ID.
2. **Write reviewer cards** from real, dated sources only (~10 lines each, evidence rated strong, some, or thin; thin cards fall back to role and are labeled "role-based"; load any written standard skill as the card's core). Keep cards as working notes, never in a skill.
3. **Run reviewers:** one fresh subagent per card side by side, none seeing another's review. Each scores 1 to 5 per rubric point tied to a draft section, plus top 3 changes, objections, what to keep, and first question. Reviewers never rewrite the draft.
4. **Run the judge** from this bot's own turn: a fresh subagent (neither drafter nor reviewer) weighs reviews (decision maker first, then card strength and purpose), settles conflicts, drops unsourced points, checks suggested facts against sources, and returns a verdict, up to 7 ranked changes with effort, a Keep list, and open questions.
5. **The person decides.** Show the verdict and ranked changes, apply only what they pick through the drafting skill, and offer one rerun. Ask before editing any reviewer's written standard skill.

## Default rubrics

Start from the fitting rubric and agree 4 to 7 points with the person:

- **Customer deck:** value in customer terms with record numbers; clear ask the decision maker can say yes to; every claim sourced; fits meeting time; next steps have owner and date.
- **Team brief or plan:** problem and urgency in paragraph one; one recommendation with options beaten; cost, risk, and owner stated; facts and numbers sourced; decision and cutoff explicit.
- **Customer message:** point in first two lines; answers what was asked; tone matches relationship and writing voice; promises keepable within compliance guidelines; next step clear.
- **Anything else:** meets its purpose; reader can act without asking; every fact sourced; nothing from another unit.

## Never

- Invent quotes or views, put customer quotes into the draft, contact reviewers, share the draft, use another unit's sources, let the drafter judge, let reviewers see each other's work, or replace Verify work.

## What good looks like

- Every card states its evidence source and strength; every judge change traces to a reviewer reason and draft section; only the person's picked changes moved.

## Team spec

Reads: Your team and Systems of record, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

> **Verdict: nearly ready.** Decision maker (customer VP Ops; card: strong, 3 dated call notes) scores value 4/5 and renewal ask 2/5.
> 1. **Lead ask with usage numbers on slide 3.** Small. 3 of 4 reviewers, including decision maker.
> 2. **Drop roadmap slide.** Small. Two reviewers flag unsourced dates.
> 3. **Name an owner per next step.** Medium. Finance card is role-based.
> **Keep:** one-page summary and support timeline. **Open:** keep pricing in this deck or send after?
