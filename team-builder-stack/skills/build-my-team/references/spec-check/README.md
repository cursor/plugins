# Spec check

`check_spec.py` checks the team spec, the skill library, and the knowledge files they name. It needs only Python 3. Skills don't name it or its options; they point here, and this file is the one place its commands live.

## Check a draft

The spec check is how a skill, a draft skill, the whole library, or the spec is checked before it's saved. Put the draft in the skills folder with the library skills, and run:

```bash
python3 check_spec.py --spec /workspace/team-builder-stack/team-spec.md --skills <folder of library skills>
```

Pass `--rules` when the person has a rules file. Leave it out when they do not. The file's format, and an empty template, are in [Skill rules](../skill-rules/README.md).

```bash
python3 check_spec.py --spec /workspace/team-builder-stack/team-spec.md --skills <folder of library skills> \
  --rules <the person's rules file>
```

The script writes nothing. It exits non-zero and prints a plain list of what is missing or broken, per bot, workflow, routine, system, and skill, such as a workflow that runs on a bot the spec doesn't list, a handoff to an unknown bot, or a template recorded as content instead of a location.

On each skill, the check flags a vague term from the shared list. Keep the words only when the same line or the next line has `<!-- vague-ok: reason -->`, and the reason says why. A workflow skill and a utility skill need a `## What good looks like` section, and the section is not empty. An operating guide has none only while the operating-guide reference says why. A heading inside a code fence does not count. On workflow skills, the check validates step fields per [How to fill each step](../../../write-a-workflow-skill/references/workflow-skill.md#how-to-fill-each-step) and accepts a legacy `Does:` line for one release. That check lives in this script, and the publication check calls the same one. Fix every line the check prints before the skill is saved. When `--rules` names a file, the check enforces that file too. That file holds skill-structure patterns and required sections. It does not hold the person's words. Avoided terms are read from the voice skill in the skills folder, from Words to use and Words to avoid. An empty list flags nothing. The same check flags a phrase list or a definition block of four or more identical lines in two files when neither file points at the other. An allow-list entry has a reason. When synced plugin skills sit in the skills folder, the check also flags missing or mixed version stamps and drift from `Plugin version applied`, as [Apply a plugin update](../../../apply-a-plugin-update/SKILL.md#plugin-delivery-and-version-stamps)'s Plugin delivery and version stamps section says.

## Knowledge check

The same check flags knowledge problems in the spec and in the files next to it:

- a retired source name still used outside the Retired sources line. Keep that name only when the same line or the next line has `<!-- retired-ok: reason -->`, and the reason says why that mention stays. A marker with no reason does not count.
  Enforced by: the spec check.
- a dated scratch, draft, or backup folder or file older than the scratch keep window
- a duplicate copy of the team spec
- a status line with no calendar date, including one that says today, this week, or currently
- a fact or task line with no source link
- an input a library skill names on an `Input:` line that the spec's Inputs list does not
- a named source, archive folder, or drafts path that will not open

A file whose name says proposal is listed so the person can decide. The check does not decide that the proposal is still alive.

Keep windows come from the spec. When a line is missing, the check uses scratch 7 days, status lines 14 days, and open tasks 30 days. Plugin skills are not library skills, so an `Input:` line in a plugin skill is not compared with the spec.

Who verifies is either a specialist or manager bot under Your team, or none, in any case and with or without a reason. Anything else, such as a misspelled bot name, is listed by the check. A bot named under Your team is matched first, so a bot whose name starts with None is still that bot.

## Corrections register report

Compute repeat thresholds and guidance-row ages directly from the `### Corrections register` table in the team spec without hand-counting:

```bash
python3 check_spec.py --spec /workspace/team-builder-stack/team-spec.md --register-report
python3 check_spec.py --spec /workspace/team-builder-stack/team-spec.md --register-report --today 2026-12-09
```

The report lists:

- **Urgent repeats** (`Times seen >= 3` and still open, meaning `Where enforced` is blank or `none`)
- **Skill updates** (`Times seen == 2` and still open)
- **Watching** (`Times seen == 1` and still open)
- **Guidance only** (every row whose `Enforcer type` starts with `guidance`, with its age in whole days from `Date first seen` to `--today` or today's date, or `age not confirmed` if the date is invalid or in the future)

If `### Corrections register` is missing from the spec, the report says so and lists no rows.

