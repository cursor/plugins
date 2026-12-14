---
name: inform-team-builder
description: "Called by a bot when a skill, guide, routine, or rule should change; sends Team Builder evidence."
---

# Inform Team Builder

**Type:** utility skill.

Team Builder Stack · version 0.28.0

Send Team Builder one direct message when a skill, operating guide, routine, or standing rule should change. Unit facts and work preferences stay in this bot's own memory or unit record and never come here. Every proposal must state a general rule for every bot running that item (rewrite or decline single-unit facts). This skill only sends the message; Team Builder applies changes only after the person's yes.

## Steps

1. **Load.** Read Your team for Team Builder. Read the item that should change and copy its current text from where it lives.
2. **Do the work.**
   - **The message:** Fill the template below with linked evidence and no unit-specific facts. Do not send without both an `Enforced by` line and a `Single home` line as [Verify work](../verify-work/SKILL.md#enforced-by) defines them.
   - **When to wake Team Builder:** Wake Team Builder to act now (`Act now: yes`) only when a run failed or something was written wrong. Otherwise send without waking it (`Act now: no`, held for the weekly decision list).
   - **No Team Builder:** On a scheduled run, follow [Delegate work](../delegate-work/SKILL.md#scheduled-runs). Otherwise send the same message to the person in this chat and stop.
3. **Verify.** Confirm the proposed rule is general, current text matches, every evidence link opens, no unit fact appears, and both `Enforced by` and `Single home` match [Verify work](../verify-work/SKILL.md#enforced-by).
4. **Record.** The message is the record; do not copy it into memory, the team spec, or a unit record.
5. **Hand off.** From this bot's own turn (never a subagent), send one direct message to Team Builder (never in a group chat or to another person's bot), waking it only when `Act now: yes`. Never ask Team Builder for a yes. On a scheduled run, follow [Delegate work](../delegate-work/SKILL.md#scheduled-runs).

## Template

```markdown
**Setup change: <skill, operating guide, routine, or standing rule>**
- Item: <name, and where it lives>
- Current text: <current text>
- Proposed text: <general rule for every bot running that item>
- Enforced by: <a check, required field, example, or guidance and why>
- Single home: <existing home>. reuse: <path> (or new home: <reason>)
- Evidence: <links>
- Act now: <yes, a run failed or a write was wrong | no, hold for the weekly decision list>
```

## What good looks like

- Team Builder (or the person when there is no Team Builder) got one general-rule message with current text, proposed text, `Enforced by`, `Single home`, and linked evidence.
- Team Builder was woken only when a run failed or a write was wrong; scheduled runs followed [Delegate work](../delegate-work/SKILL.md#scheduled-runs); nothing was changed here.

## Team spec

Reads: Your team and Records and logs, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

> **Setup change: Monday update**
> - Item: Monday update, step 2
> - Current text: save the note to the CRM before the check
> - Proposed text: run the check, then wait for a yes before the note is saved
> - Enforced by: a required field, the step's Needs your review line says the note waits for a yes.
> - Single home: the Monday update step. reuse: the Monday update skill
> - Evidence: failed run (linked) that wrote a figure missing from the source
> - Act now: yes. A run wrote the wrong record.
