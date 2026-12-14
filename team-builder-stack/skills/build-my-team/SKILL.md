---
name: build-my-team
description: "Use when starting a team or missing a team spec; writes the spec and first bot."
---

# Build my team

**Type:** workflow skill.

Team Builder Stack · version 0.28.0

Build the team for the person in this chat, starting with one bot for one unit of work (or check their setup if they already have bots). Never ask who the team is for; work in your own chat with them, use their words, and skip what they already told you.

## Steps

1. Read the team spec and [principles](../explain-how-it-works/references/principles.md). On the installed plugin path, flag any library skill sharing a Team Builder name in one plain line and offer to rename it after a yes (never delete it); on the synced path, follow [Apply a plugin update](../apply-a-plugin-update/SKILL.md#plugin-delivery-and-version-stamps).
2. **Existing bots (faster path):** Run [Check my bots](../check-my-bots/SKILL.md) first to learn their real setup, propose a tailored team from it, and ask only to confirm or fill gaps with tailored purpose questions (no generic interview).
3. **Role, purpose, and clock:** Ask their role, business outcomes and metrics, what they need to know, what it is for, how it should reach them, and their home time zone (every routine schedule uses it). Leave Ask budget empty for the default unless they set a number ([Ask budget](../explain-how-it-works/references/principles.md#ask-budget)).
4. **Units:** Ask what carries its own history (e.g., accounts or projects) and how many. Size the unit to their scope using [When something gets its own bot](../explain-how-it-works/references/principles.md#when-something-gets-its-own-bot): queues (tickets, leads, 150 renewals) get one owner bot, not one bot per item. Recommend and ask for short-lived units.
5. **Workflows:** Ask up to five repeated workflows per unit by their real names, pick the first one together (default: most frequent), and offer [Coach my bots](../coach-my-bots/SKILL.md) to mine recent chats later.
6. **First workflow skill:** Write it with [Write a workflow skill](../write-a-workflow-skill/SKILL.md) from the last real run, showing a workflow diagram on a Page and writing the skill only after the person confirms the diagram.
7. **Systems of record:** For each system the workflow reads, record connector, what it holds, unique unit ID, and what it is the system of record for, and test each connector once read-only on a real record. (Lookback windows belong in each workflow skill's Load step, not here.)
8. **Records and logs:** Agree where unit records, drafts, unit logs, task list, cross-unit reports, optional finished work, and log-detail rules live (use IDs and links only for sensitive work), plus Who verifies (specialist or manager bot, or none).
9. **Proposed team:** Include the person's existing primary bot as manager bot (keeping its name) when it already handles cross-unit requests. Fill [references/team-spec-template.md](references/team-spec-template.md) with only what Grok Bot does not keep (copy live routines with Delivers to above one-line Prompt; leave Plugin version applied blank until Apply a plugin update records it). Run the spec check ([references/spec-check/check_spec.py](references/spec-check/check_spec.py), using [references/spec-check/vague-terms.json](references/spec-check/vague-terms.json) and documented in [references/spec-check/README.md](references/spec-check/README.md#check-a-draft)) on the draft spec and library skills, passing the person's rules file when they keep one (formatted per [references/skill-rules/README.md](references/skill-rules/README.md) and [references/skill-rules/template.json](references/skill-rules/template.json)), and fix every line it flags before saving. Summarize each bot, skill, and operating guide in one plain line, wait for a yes, then save the spec with version, date, and change log.
10. **First bot and Auto-review suggestions:** Build the first bot with [Build a bot](../build-a-bot/SKILL.md). For rules that must never be broken (tailored to their Systems of record, such as no external sends or system-of-record deletes without an approval card), draft plain-English Auto-review rule suggestions for the person to add to their Auto-review rules in Settings and confirm on a card; only they can set those, and templates never carry them. Run the bot once by hand together and wait for their review.
11. **Weekly bot review:** Confirm the slot in Your role (or offer the default from [Team Builder setup](../set-up-team-builder/references/team-builder-setup.md#weekly-bot-review) and save after a yes). [Set up Team Builder](../set-up-team-builder/SKILL.md) offers and turns on the weekly routines in [Team Builder setup](../set-up-team-builder/references/team-builder-setup.md#routines) (Knowledge cleanup and Weekly review prep on; Weekly audit on only when a bot drafts outgoing messages); note which are on (or offer [Set up Team Builder](../set-up-team-builder/SKILL.md) if they are not set up yet). Do not add a routine in this step.

**Reply.** What exists now, when the weekly bot review is, what waits for a yes, which weekly routines are on, and the next step (model bot shares a Bot template, Build a bot builds the next units from it, and Coach my bots captures feedback).

## What good looks like

- Check: at most 200 words.
- Names what exists now, when the weekly bot review is, what waits for a yes, which weekly routines are on, and the next step (Bot template, Build a bot for next units, Coach my bots for feedback).
- Wrong: a bot or routine was created before the yes, a schedule is copied into this skill, or a routine was added in step 11.

## Team spec

Reads: Your role, Your team, Your workflows, Systems of record, and Records and logs, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

The person writes: "Help me build my first bot. As a CSM, I drive renewals, adoption, and expansion for twelve accounts."

> Each account keeps its own history, so each will get its own bot from one account blueprint. Let's start with Account research.
>
> Next I'll walk through your last real run: which apps each step reads, where its template lives, and where you want to review before the bot continues. What time zone are you in? Every routine runs on that clock.
