---
name: set-up-team-builder
description: "Use when asked to set up Team Builder; creates that bot from the plugin after a yes."
---

# Set up Team Builder

**Type:** workflow skill.

Team Builder Stack · version 0.28.0

The person's primary bot runs this. It creates one bot named Team Builder from the operating guide, profile facts, and routines in [references/team-builder-setup.md](references/team-builder-setup.md), and Team Builder creates its own routines in its own chat. Set only that bot's name; where its about line is kept follows [About line](../build-a-bot/references/operating-guide.md#about-line). Never delete a bot or create a second Team Builder.

## Steps

1. Confirm how the person receives Team Builder Stack skills per [Apply a plugin update](../apply-a-plugin-update/SKILL.md#plugin-delivery-and-version-stamps) (installed plugin or matching synced library set) and that the skills are in place before continuing.
2. Read the team spec, the principle that applies in [principles](../explain-how-it-works/references/principles.md), [Team Builder operating guide](../team-builder-operating-guide/SKILL.md), [references/team-builder-setup.md](references/team-builder-setup.md), and [Apply a plugin update](../apply-a-plugin-update/SKILL.md) fresh. Save no extra copies into the library.
3. Check for an existing Team Builder among the person's bots and under Your team. If one exists, do not create a second: check the Weekly bot review line under Your role, whether any bot in the team spec drafts outgoing messages (which decides whether Weekly audit is on), and message Team Builder in its own chat (waking it) to reply with its three profile facts and routines by exact saved text. Finish this turn without waiting. When it replies, compare against [references/team-builder-setup.md](references/team-builder-setup.md) (where the person's text and the plugin's overlap, theirs wins, and the edit goes back as a plugin suggestion per Run the weekly bot review). If nothing is missing, message Team Builder to run Apply a plugin update in its own chat and tell the person to continue there. Otherwise finish only the missing items (skip step 5).
4. Summarize what you will create in one plain line each: Team Builder's three profile facts, Knowledge cleanup (on), Weekly review prep (on), Weekly audit (on only when the team spec lists a bot that drafts outgoing messages, otherwise off), and the weekly bot review calendar slot (existing slot or default from [references/team-builder-setup.md](references/team-builder-setup.md#weekly-bot-review)), or only what step 3 found missing. Ask and wait for a yes.
5. On a yes, create one bot named Team Builder (about line per [About line](../build-a-bot/references/operating-guide.md#about-line)).
6. Settle the weekly bot review before creating routines: use an existing invite, create one from the step 4 summary, or hand the person the details from [references/team-builder-setup.md](references/team-builder-setup.md#weekly-bot-review) when no calendar is connected, and save the slot under Your role. Then message Team Builder directly (waking it) to save the three profile facts, Read its operating guide and Shared rules, and create each missing routine in its own chat from [references/team-builder-setup.md](references/team-builder-setup.md#routines) (or report differences without changing existing routines).
7. Ask Team Builder to report back each routine's name, schedule or trigger, on/off state, and prompt; finish this turn without waiting. When it replies, run [Verify work](../verify-work/SKILL.md) with that report, the three profile facts, the operating guide, and [references/team-builder-setup.md](references/team-builder-setup.md), and wait for the fresh checker before saying setup is complete.
8. If the team spec exists, update Your team and Routines after a yes (Team Builder, type builder, its routines with Delivers to above the one-line prompt; leave Plugin version applied blank until Apply a plugin update records it). Do not write a new team spec here.

**Reply.** Whether Team Builder was created or already existed, which routines are on, what still waits for a yes, and where to talk to Team Builder.

## What good looks like

- Check: at most 150 words.
- Says whether Team Builder was created or already existed, which routines are on, what still waits for a yes, and where to talk to Team Builder.
- Wrong: a second Team Builder is created, plugin skills are copied into the person's library, a routine is created before the yes, or the bot that created Team Builder grades the setup check.

## Team spec

Reads: Your role and Your team, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

The person writes: "Set up Team Builder."

> You don't have a Team Builder yet. On your yes I'll create:
> 1. Team Builder, following the plugin's operating guide and profile facts (never creates or saves bots, skills, routines, or specs without your yes).
> 2. Weekly routines: Knowledge cleanup and Weekly review prep (both on; Weekly audit stays off until a bot drafts outgoing messages).
> 3. A weekly bot review invite using the slot in the setup reference (or your existing invite).
>
> Shall I create Team Builder?
