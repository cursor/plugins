---
name: write-a-workflow-skill
description: "Use when turning a repeated workflow into a skill; writes a five-step skill from real examples."
---

# Write a workflow skill

**Type:** workflow skill.

Team Builder Stack · version 0.28.0

Turn one repeated workflow into one five-step skill (for one unit or across units). Skip any step already answered by a calling skill.

## Steps

1. Read the team spec, [principles](../explain-how-it-works/references/principles.md), and Your workflows backlog.
2. **Place it:** Decide unit vs cross-unit and which bot blueprint runs it ([Context isolation and traceability](../explain-how-it-works/references/principles.md#context-isolation-and-traceability)); unit facts stay with the bot, process goes in the skill.
3. **Interview** per [Interviewing for a workflow](references/workflow-skill.md#interviewing-for-a-workflow): one real recent run, examples, audience, trigger, lookback, ask-first vs draft-first, plan-first vs straight-through, review pauses, connectors, templates and owners; probe vague answers.
4. **Verify real systems:** Run one read-only lookup per connector, inspect 2-3 recent output examples and existing templates, and ask about any mismatch.
5. **Diagram first:** Draw the workflow on a Page (steps, owners, review pauses, outputs; or in chat when a Page cannot be made), send the link in chat with open questions only, refine until the person confirms it, and write the skill only after that yes.
6. **Draft the skill:** Sort rules via [Standard, utility, or workflow-specific](references/workflow-skill.md#standard-utility-or-workflow-specific) (reusing or lifting shared guidelines into standard skills). Write from [references/workflow-skill.md](references/workflow-skill.md) named per [Naming a skill](references/workflow-skill.md#naming-a-skill): lead with the outcome, short habits, 1-2 real-derived examples with made-up names, bans only where costly with reasons, cheap check in Load for skills a routine or another bot's scheduled run starts, and calls to Verify work, Delegate work, Triage work, and Writing voice where each applies.
7. **Template location:** Let the person pick one home (in the skill started from [references/template.md](references/template.md), a Grok Bot Page by title, or a connector link with owner noted) and agree What good looks like ([Definition of good](../explain-how-it-works/references/principles.md#definition-of-good)).
8. **Keep specifics out:** Account and channel names live in the team spec; schedules live in the routine.
9. **Check and save:** Fill every step's first sentence and fields per [How to fill each step](references/workflow-skill.md#how-to-fill-each-step) (referencing [Log at draft time](references/workflow-skill.md#log-at-draft-time) without copying it). Run the spec check ([spec check reference](../build-my-team/references/spec-check/README.md#check-a-draft)) with the person's rules file when one exists. Fix every line it flags before you save; ask on missing facts. Confirm the name is free and not a plugin skill name, show the full skill and template, follow [Shared rules](../shared-rules/SKILL.md)' Memory and how I work rule to save after a yes with no working-folder copy, and have [Verify work](../verify-work/SKILL.md) read it back.
10. **Hand run and routine:** Run once on a safe real example for review, recommend a trigger per [Waiting on something](references/workflow-skill.md#waiting-on-something) (plus review-time calendar offer for scheduled plan-first skills), wait for a yes before turning on any routine or calendar invite, and update Your workflows (removing from backlog) after a yes.

**Reply.** Skill name, what it does, which bot runs it and when, and what waits for a yes.

## What good looks like

- Leads with the outcome; bans only where a mistake is costly, each with its reason.

## The five workflow steps

Every workflow skill runs the five steps in [references/workflow-skill.md](references/workflow-skill.md#the-five-steps) in order, with its template in one place (in the skill, a Page, or a linked system of record).

## Team spec

Reads: Your role, Your team, Your workflows, Systems of record, and Records and logs, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

The person writes: "I keep writing a renewal note for each account. Make it a skill."

> I checked Account A in the CRM and read your last three renewal notes (four parts: renewal date and value, usage trend, open risks, and ask). I drew the workflow on a Page: Renewal note workflow (linked).
>
> Two notes read the usage report while one reads the CRM field, and they disagree for Account A. Which should the skill trust? Once you confirm that and the diagram, I'll write the skill.
