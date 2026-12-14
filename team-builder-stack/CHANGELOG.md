# Changelog

Changes to the Team Builder Stack, for people using it. Newer entries come first. A release turns Unreleased into a version entry.

## 0.28.0 (2026-12-11)

Categories touched: shared rules, operating guide layout, routine form, team spec layout, workflow skill step fields.

- Extended the cheap check and quiet no-change path in [Verify work](skills/verify-work/SKILL.md) and [workflow skill guidance](skills/write-a-workflow-skill/references/workflow-skill.md) to runs started by a message or dated file from another bot's scheduled run. That path writes nothing to Systems of record and sends a quiet report, carrying or rebuilding the starter's report lines from its own reads, only when the starting handoff's `Waits` says the sender waits. Script check now covers bookkeeping-only marker writes, rechecks say how a recurring refresh of the same unit keeps stamps, and routine blocks gain an optional `Fans out to` field (a number or a range) that [Run the weekly bot review](skills/run-the-weekly-bot-review/SKILL.md) counts.
- Tightened [Verify work](skills/verify-work/SKILL.md) for speed and accuracy: scripts run first on exact outbound text, fail lines carry `fact` or `wording` plus exact `Before:`/`After:` patches (with wording-only fixes needing no new checker round), `Not checked` covers unsettleable, stopped, down-source, and deadline-skipped claims, figures and data pulls use blind checks with explicit tolerance rules, `"not yet"` claims reopen sources right before send, the claims check closes seven bare-number bypasses and adds per-bot prohibited terms, freshness windows, and quoted/reported-speech handling, and a new stamp helper script formats canonical `Checked:` lines in the home time zone.
- Clarified [Delegate work](skills/delegate-work/SKILL.md) with a worker-threshold example, a rule against polling a worker, and an explicit rule to start a new worker for fixes instead of resuming the old one.
- Shipped the shared vague-term list inside [Spec check](skills/build-my-team/references/spec-check/README.md) so the spec check runs in an installed or synced plugin copy without needing a repository checkout.
- Compressed shipped skills and [principles.md](skills/explain-how-it-works/references/principles.md), removed redundant `references/guide/*` chapters after relocating Team Bot rules to [operating-guide.md](skills/build-a-bot/references/operating-guide.md#personal-bots-and-team-bots), inlined the five utility `template.md` files and review-panel rubrics, and merged Team Builder setup references into [team-builder-setup.md](skills/set-up-team-builder/references/team-builder-setup.md) (keeping all 7 weekly review sections, including Knowledge).
- Front-loaded all 21 skill descriptions, added reload-after-summary to [Shared rules](skills/shared-rules/SKILL.md), required relative helper-file paths in owning skills, converted remaining word caps to deterministic `Check:` lines, automated Corrections register math in [Spec check](skills/build-my-team/references/spec-check/README.md#corrections-register-report), clarified routine handoffs and waking bots waiting on handoffs, and kept plain-English card-confirmable Auto-review rule suggestions.

## 0.27.0 (2026-12-09)

Categories touched: shared rules, operating guide layout, profile facts, routine form, team spec layout, workflow skill step fields.

- [Build a bot](skills/build-a-bot/SKILL.md) covers creating the bot, saving its guide and skills, messaging setup, and updating Your team under one plan yes (live routines and dropping template memories keep their own explicit yes).
- [Check my bots](skills/check-my-bots/SKILL.md) records primary-bot routine triggers moved onto an event as spec updates, flags paused/off live routines, and cites both Team Bot learning pages in [Personal bots and team bots](skills/build-a-bot/references/operating-guide.md#personal-bots-and-team-bots).
- Removed the team map Page and document (keeping [Spec check](skills/build-my-team/references/spec-check/README.md)), folded Save what we learned into [Coach my bots](skills/coach-my-bots/SKILL.md) (21 shipped skills), removed maintainer-only skills from the shipped plugin, and removed per-version apply checklists in favor of direct comparison against current templates scoped to this changelog.
- Dropped `Does:` from new workflow skill steps in [the workflow skill template](skills/write-a-workflow-skill/references/workflow-skill.md#the-skeleton) (defaulting missing `Hands to` to next step, no wait; spec check still accepts `Does:` for one release with migration in [Apply a plugin update](skills/apply-a-plugin-update/SKILL.md)), added closed-form `Check:` lines wired to the output check script in [Verify work](skills/verify-work/SKILL.md), and added the workflow diagram step to [Write a workflow skill](skills/write-a-workflow-skill/SKILL.md#steps).
- Made [Shared rules](skills/shared-rules/SKILL.md) the single home for shared rules (adding Team spec, Act on a clear instruction, One place for decisions, Platform limits and removals, and Mixed plugin versions), stamped every shipped skill with its version, updated [Human judgment](skills/explain-how-it-works/references/principles.md#human-judgment) and [Ask budget](skills/explain-how-it-works/references/principles.md#ask-budget), merged weekly bot requests into one message per bot in [Run the weekly bot review](skills/run-the-weekly-bot-review/SKILL.md#prep-part), and folded freshness reopening into [Verify work](skills/verify-work/SKILL.md#check-once).

## Earlier releases (category map)

For [Apply a plugin update](skills/apply-a-plugin-update/SKILL.md), categories touched by each earlier release:

- **0.26.0 (2026-11-29):** shared rules, operating guide layout, routine form, team spec layout, workflow skill step fields (Check once, Clean up knowledge, scheduled-run handoffs, weekly audit, Corrections register, Enforced by and Single home, claims and words checks).
- **0.25.3 (2026-10-28):** team spec layout (Who verifies none handling, optional Hands to none with reason, connector-product wording checks).
- **0.25.2 (2026-10-27):** shared rules, operating guide layout, profile facts, team spec layout (Grok Bot wording alignment, over-20 profile fact flags, fact 3 guide read, manifest version sync).
- **0.25.1 (2026-10-24):** shared rules (workers read result files only; stuck worker stop and fresh fix worker).
- **0.25.0 (2026-10-23):** operating guide layout, profile facts, routine form (task/note read-back links, named self-deleting check-backs, profile fact read-backs, 120-char descriptions).
- **0.24.1 (2026-10-23):** workflow skill step fields (long-job workers, Small/Large plan templates).
- **0.24.0 (2026-10-23):** shared rules, workflow skill step fields (Numbers and claims fresh check, plan-first marker, `Done when: <what> in <where>`).
- **0.22.0 (2026-10-19):** profile facts, routine form, team spec layout (setup facts as profile facts, `Delivers to` above prompt, template memory boundary check).
- **0.21.2 (2026-10-16):** none (README company name update only).
- **0.21.1 (2026-10-15):** none (team map look fallback; team map removed in 0.27.0).
- **0.21.0 (2026-10-14):** team spec layout (bot look fields; team map removed in 0.27.0).
- **0.20.1 (2026-10-14):** none (team map routine diff markers; team map removed in 0.27.0).
- **0.20.0 (2026-10-14):** operating guide layout, workflow skill step fields (manager-asked checks in Inform manager bot and owner handoffs).
- **0.19.0 (2026-10-13):** shared rules, operating guide layout (script checks, labeled self-reviews, quiet scheduled runs, stop rules).
- **0.18.0 (2026-10-13):** routine form, team spec layout, workflow skill step fields (Runs per week, cheap Load checks, scheduled draft-and-report, Act now field).
- **0.17.0 (2026-10-13):** shared rules, team spec layout (Inform manager bot chat changes, Plugin delivery field).
- **0.16.0 (2026-10-13):** team spec layout, workflow skill step fields (six step fields, 120-char descriptions, handoff Waits, spec check).
- **0.15.0 (2026-10-12):** routine form, team spec layout (Apply a plugin update, Plugin version applied, Routines in spec, Inform Team Builder).
- **0.14.2 (2026-10-12):** none (handoff diff matching).
- **0.14.1 (2026-10-12):** workflow skill step fields (named nested steps under Do the work).
- **0.14.0 (2026-10-12):** operating guide layout (unit sizing, primary bot as manager, missing-bot proposals).
- **0.13.0 (2026-10-11):** routine form (weekly bot review cadence, Clean up knowledge, one-skill routines).
