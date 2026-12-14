---
name: apply-a-plugin-update
description: "Use when the plugin version is newer than the team spec; applies only approved changes."
---

# Apply a plugin update

**Type:** workflow skill.

Team Builder Stack · version 0.28.0

Bring an existing team in line with the installed plugin across six categories: shared rules, operating guide layout, profile facts, routine form, team spec layout, and workflow skill step fields. Change nothing without a yes. Write only general rules; unit facts stay in unit records or bot memory.

## Plugin delivery and version stamps

`Plugin delivery` under Your team is one of two paths:

- **Installed (default).** Install from Connect apps in Grok Bot (or `/add-plugin team-builder-stack` in Cursor) with `Plugin delivery: installed`. Bots read plugin skills, including [Shared rules](../shared-rules/SKILL.md), from the plugin; keep no library or working-folder copies. Returning to installed batches removals per [Shared rules](../shared-rules/SKILL.md)' Platform limits and removals rule.
- **Synced library.** For previews or without an install, set `Plugin delivery: synced into the library by the plugin maintainer` and sync all plugin skills from one version. Never mix paths.

Each shipped skill carries a version stamp (`Team Builder · version <version>` on [Team Builder operating guide](../team-builder-operating-guide/SKILL.md); `Team Builder Stack · version <version>` on others). Mismatches follow [Shared rules](../shared-rules/SKILL.md)' Mixed plugin versions rule.

## Steps

1. **Load.** Read this skill, team spec (`Plugin version applied`, `Plugin delivery`, `Routines`), and [CHANGELOG.md](../../CHANGELOG.md). Check stamps per [Plugin delivery and version stamps](#plugin-delivery-and-version-stamps) (`team-builder-stack/.cursor-plugin/plugin.json` vs [Team Builder operating guide](../team-builder-operating-guide/SKILL.md) on installed; all synced skills on synced); report any mismatch and stop. Open current templates: [operating guide](../build-a-bot/references/operating-guide.md), [workflow skill template](../write-a-workflow-skill/references/workflow-skill.md#the-skeleton), [Team Builder setup](../set-up-team-builder/references/team-builder-setup.md), and [blank team spec](../build-my-team/references/team-spec-template.md). Copy steps into the run checklist with skip reasons.
2. **Do the work.**
   - **Which changes.** Compare against current templates. If `Plugin version applied` is recorded and not older than installed (compare left to right), say so in one line and stop. When older, read [CHANGELOG.md](../../CHANGELOG.md) after `Plugin version applied` through installed and compare only touched categories; when blank or absent, compare all six.
   - **One list.** Use the template below, skipping matches, and wait for a yes on which numbers to apply. Never overwrite person-made edits: theirs wins, and overlaps go back only via [Run the weekly bot review](../run-the-weekly-bot-review/SKILL.md#review-part)'s Review part. Guides pointing to [Shared rules](../shared-rules/SKILL.md) with fact 3 naming both update automatically; otherwise offer the pointer and move team edits under Team rules. For library workflow skills still carrying `Does:` lines, offer to migrate each step off `Does:` (moving its text to the step's first sentence when needed) and optionally drop redundant `Hands to:` lines handing to the next step with no wait; note that the spec check still accepts `Does:` for one release so the person can skip or defer it. On installed, offer to rename (never edit) library copies of Team Builder skills; skip when synced.
   - **Apply only the yes.** Apply only approved numbers. Message each bot only its approved profile fact, standing rule, or routine (unit facts stay in its memory). Run the spec check ([spec check reference](../build-my-team/references/spec-check/README.md#check-a-draft)) with the person's rules file when one exists. Fix every line it flags before you save; ask on missing facts. Keep one dated backup per changed file and delete staged drafts.
3. **Verify.** Run [Verify work](../verify-work/SKILL.md) on the approved list, saved spec, guides, and bot reports, and wait.
4. **Record.** Once every item has an answer, set `Plugin version applied` to installed, and update spec version, date, and change log (with skips).
5. **Hand off.** Report changes, skips, and recorded version; message each bot only pending saves.

## What good looks like

- Compared against current templates scoped to [CHANGELOG.md](../../CHANGELOG.md) categories after `Plugin version applied` (all six when blank).
- Nothing changed without a yes; person-made edits kept; no unit facts in shared text; one dated backup per file, no leftover drafts; synced stamps matched; `Plugin version applied` updated.

## Template

```markdown
# Plugin update, to <installed version>

Nothing changes until you say yes to a number.

1. **<Category>.** <Bot type, bot, or spec>. Current: <text or missing>. Proposed: <text>. From current templates (<version or full>).
```

## Team spec

Reads: Your role and Your team, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule (plus `Routines` and `Plugin version applied`).

## Example

> No plugin version is recorded, so I compared all six categories against current templates. Nothing changes without a yes.
> 1. **Shared rules and profile facts.** Owner guide and Account A: point to Shared rules, move team edit under Team rules, name both in fact 3.
> 2. **Team spec layout.** Account A has an unlisted live routine: add trigger and one-line prompt to Routines.
>
> Apply both, or one?
