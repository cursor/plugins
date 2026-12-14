---
name: check-my-bots
description: "Use when checking bots or setup against the team spec; proposes fixes."
---

# Check my bots

**Type:** workflow skill.

Team Builder Stack · version 0.28.0

Read-only discovery and audit. Change nothing without a yes (except saving an initial team spec after a yes). Ask the person when something cannot be seen; never guess.

## Steps

1. Read the team spec and [principles](../explain-how-it-works/references/principles.md).
2. **Interview:** Ask what each bot is used for, what works, what is redone by hand, one real recent run, and which workflows touch sensitive data (check those first). Confirm scope and ask before messaging any bot. On a scheduled run, draft findings with a Needs you list without waiting.
3. **Inventory:** List each bot's about line, profile facts, operating guide, and routines (with time zones), library skills, connectors (one read-only lookup each), open tasks, and routine run histories (via the owning bot only when permitted). Mark unreadable items; never guess.
4. **Check live state against the spec** (step 8 runs the spec check for static spec, skill, prompt, duplicate, version-stamp, and knowledge checks):
   - **Skill copies and corrections:** Follow [Apply a plugin update](../apply-a-plugin-update/SKILL.md#plugin-delivery-and-version-stamps) (offer to rename overriding library copies on installed path; list unused plugins; batch removal asks per Platform limits and removals; flag live working-folder skill copies; flag correction-only library skills per Memory and how I work).
   - **Bot consistency, about lines, guides, and profile facts:** Bots of one type share one operating guide and skills (unit name only; no unit facts in shared files); blueprints, bot template links, live handoffs, and about lines match [operating-guide.md](../build-a-bot/references/operating-guide.md#about-line); operating guides have the 5 sections, Shared rules pointer, Inform Team Builder, and type who-tells-whom line; each bot has 3 profile facts under 500 chars (template-built bots dropped foreign memories per [Build a bot](../build-a-bot/SKILL.md) step 10). Compare Team Builder against [Team Builder setup](../set-up-team-builder/references/team-builder-setup.md) (mark unreadable memories not confirmed on scheduled runs).
   - **Memory, task list, and corrections register:** Use [Clean up knowledge](../clean-up-knowledge/SKILL.md#review)'s memory flags. Confirm owner skills close tasks and run [Inform manager bot](../inform-manager-bot/SKILL.md), daily brief respects [Ask budget](../explain-how-it-works/references/principles.md#ask-budget) and updates silently when out of date, and deferred tasks use `Done when: <what> in <where>` (flag missing-line workflow skills once for Coach my bots; list open tasks lacking it per bot with proposed lines under Questions). Check the [Corrections register](../build-my-team/references/team-spec-template.md#corrections-register) exists with exact columns.
   - **Routines and workflow skills:** Match live routines to [Routines](../build-my-team/references/team-spec-template.md#routines) in the home time zone (owner bots get asks from manager kickoff's dated file unless agreed). A primary bot moving a routine to an event trigger ([When your Bot takes initiative](https://docs.grok.com/grok-bot/initiative)) is a spec update to record, not drift; flag paused or off routines (note sharing a personal bot with a team turns routines off per [Grok Bot 1.6.0](https://grok.com/product/bot/changelog)). Rebuild spec Routines from labeled self-reviewed bot reports while marking non-responders not confirmed, saving only after a yes. Confirm workflow skills state lookbacks, hold no unit specifics, link live templates, respect sensitive-data logging, and follow [Personal bots and team bots](../build-a-bot/references/operating-guide.md#personal-bots-and-team-bots).
5. **Check against principles:** Check live setup against [principles](../explain-how-it-works/references/principles.md) (Verify work, skill naming, [Human judgment](../explain-how-it-works/references/principles.md#human-judgment), Ask budget, direct handoffs, single standard skills, unit isolation). Write findings in plain business words (name principles only if asked).
6. Answer setup questions from observed facts and name what could not be seen.
7. Run [Verify work](../verify-work/SKILL.md) on findings and drop any guess.
8. Run the spec check ([spec check reference](../build-my-team/references/spec-check/README.md#check-a-draft)) with the person's rules file when one exists across the library and spec. Open with one outcome (`clean`, `changes proposed`, or `blocked`), mark each bot covered or not confirmed, propose a field or check before extra guidance on repeats, and list each finding with plain reason, proposed change, and maker (Coach my bots, Build a bot, Retire a bot, rename skill, remove working-folder copy, or Done when message). Wait for a yes on which items to start.
9. If no spec exists yet, draft it, run the spec check, summarize it, save after a yes, and stop.

## Spot check

On request only: one fresh subagent per bot rechecks its three most recent outputs against sources, skill steps and skips, and template, listing drift with one proposed fix each (read only).

## Missing bots

Read only (on request or during weekly prep). Read Your role, Your team, Systems of record, skill notes, unit logs, task list, and one read-only system-of-record lookup. Propose only what evidence supports: owner bot for an unowned unit passing [When something gets its own bot](../explain-how-it-works/references/principles.md#when-something-gets-its-own-bot), specialist bot for cross-unit know-how recurring over more than one week (standard skill if fixed reference per [Build a bot](../build-a-bot/SKILL.md) step 7), primary bot as manager bot when requests span bots, or one book-owner bot for many small units. Link evidence, explain fit, note [Build a bot](../build-a-bot/SKILL.md) builds one at a time after a yes, and run [Verify work](../verify-work/SKILL.md).

## What good looks like

- Check: at most 400 words (one line per finding).
- Opens with one outcome (`clean`, `changes proposed`, or `blocked`); each finding states plain reason, proposed change, and maker; unreadable items are named, never guessed.
- Wrong: guess stated as finding, edit made before yes, library skill offered for deletion, or skill or plugin deleted.

## Team spec

Reads: Your role, Your team, Your workflows, Systems of record, and Records and logs, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

> **Outcome: changes proposed.** Checked 3 bots, 7 library skills, and team spec v4 (Account C routines unreadable; please share).
> 1. **Library skill named Triage work** overrides the plugin version. Fix: rename to Triage requests after your yes.
> 2. **Renewal note skill names Account A in step 2.** Account B would pull A's data. Fix: read from team spec (Coach my bots).
> 3. **Morning kickoff runs on Lisbon time** instead of New York. Fix: update time zone (Coach my bots).
>
> Nothing changed yet. Which items should I start?
