---
name: verify-work
description: "Called by Verify before saving or showing work; runs a fresh check, script check, or self-review."
---

# Verify work

**Type:** utility skill.

Team Builder Stack · version 0.28.0

A bot never checks its own work ([Independent verification](../explain-how-it-works/references/principles.md#independent-verification)). The calling skill says what to check; this skill says how.

## Steps

1. **Take what to check** from the calling skill: draft, claims list, unit ID, calling skill, settling sources (per Systems of record), template, and every point of What good looks like word for word. Before step 2, require a `Claims` heading next to the draft (`None` only when no sourced facts exist) and run deterministic scripts on the exact outbound text: the claims check script ([references/claims_check.py](references/claims_check.py)), the output check script ([references/output_check.py](references/output_check.py)), the voice skill's words check when a voice profile exists, and any mechanical script the calling skill names. Fix every script failure first so step 2 starts on clean zero-error output. Anything [Numbers and claims](#numbers-and-claims) covers on output that gets a fresh checker goes on to step 2. For the rest, go on to step 2 unless [When a fresh checker isn't needed](#when-a-fresh-checker-isnt-needed) allows a script check or a labeled self-review. If it covers everything there is to check, record that result as the section says and go to step 6. If it covers only part, such as one question a script settles, record that result and go to step 2 for the rest.
2. **Start a fresh checker** from this bot's own turn (never from inside a subagent; when several separate sources or claim groups need checking, start one checker in parallel per source or group): a new conversation with no part in the draft, given each skill by name, and wait for it. The checker never edits the draft. It:
   - Reopens each source itself (except where [Check once](#check-once) allows trusting a stamp) and grades every claim and every point of What good looks like pass or fail with a one-line reason.
   - Labels every fail line `fact` or `wording` plus exact `Before: <exact line>` and `After: <exact replacement, "drop", or "move to Not checked">`. An optional short `Open calls` list (omitted when empty) holds non-blocking writer-decides framing or emphasis choices; it never blocks, adds a round, or holds checkable facts (fail as `fact`) or unsettleable facts (move to `Not checked`).
   - Confirms clean step 1 output from [references/output_check.py](references/output_check.py) on any Check lines (word cap, section order, decision count) and [references/claims_check.py](references/claims_check.py) (reading extra avoided terms from the person's Writing voice skill); any listed gap or failure fails that line.
   - Confirms unit isolation by ID, fails any open question or user ask that sources could answer, fails any offer to proceed on an unchecked fact, and reads applicable guidelines fresh (noting version and date).
   - Fails any proposed fix (an edit to a skill, operating guide, template, or team spec, including weekly decision-list updates) missing valid [Enforced by](#enforced-by) and [Single home](#single-home) lines or restating content owned elsewhere.
3. **If that fails, send the check to Who verifies** (a specialist or manager bot in the team spec, waking it; for a failed start, such as a timed-out or declined approval card, retry starting once first) and write nothing until its reply arrives. On a scheduled run, follow [Delegate work](../delegate-work/SKILL.md#scheduled-runs): write nothing and record the handoff or error in the run report instead of messaging another bot directly. If Who verifies says none or that bot cannot run it, write nothing and tell the manager bot (or the person if none) with the exact error text.
4. **If a required tool is missing or a source is down,** follow [Shared rules](../shared-rules/SKILL.md)' Source down rule. In a scheduled run with nobody around, go on with what you have, reporting only what live sources confirm and listing each claim that missing tool or source settles under Not checked.
5. **Never mark it passed when the same bot ran the check,** except a script check where recorded output decides. An inline self-read is not a check, and a labeled self-review is never marked passed.
6. **Return the result** to the calling skill (claim-by-claim and What good looks like lines, script + output for script checks, or label + basis for self-reviews) and write it to the file [Check once](#check-once) names first. Every claim is either checked or in a standard `Not checked` section (`claim`, `not checked against`, `why`), covering four cases: facts no source can settle (go straight there without a fix round; answerable gaps still fail as `fact`), claims still failing after two `fact`-fix rounds, claims blocked by a missing tool or down source in a scheduled run, and claims skipped under a deadline with the person's explicit yes. A skipped step on the run checklist needs a reason; an excuse phrase from [references/claims_check.py](references/claims_check.py) fails unless the same note names Verify work, the step number, and quotes the allowing line. Nothing is saved or shown until every line passes or the person decides.

## Enforced by

Enforced by: a check, a required field, or an example, or guidance and why a check, a required field, and an example cannot hold this fix.

On the corrections register, Enforcer type is the kind this line names, and Where enforced is the approved update's Lands in line. Guidance with no such reason fails.

## Single home

A rule, list, definition, or data set has one home. Every proposed fix carries a Single home line beside Enforced by:

Single home: name the file that already holds the rule, list, definition, or data. reuse: <path>

When nothing holds it yet: Single home: new home: <why this change is the first home>.

The fresh checker fails any proposed fix missing Single home or restating content owned elsewhere.

## Numbers and claims

On output that gets a fresh checker under [When a fresh checker isn't needed](#when-a-fresh-checker-isnt-needed), five kinds of content each get their own check line:

- **A figure** stated as fact: traced to its source row for this unit and period. When checking from its source (not trusting a valid stamp under [Check once](#check-once)), pass the draft by file path; the checker runs its own query or lookup from unit ID, metric, and period and records that query or lookup and value before opening the draft's. Rounding or source-drift tolerance applies only when the calling skill or Systems of record names both the tolerance and winning source; otherwise any mismatch fails. User-chosen numbers in chat are choices, not figures.
- **A filed, sent, or done claim:** verified by reopening the system of record to find the entry itself, never by the bot's own word or tool reply.
- **A negative claim** (e.g., no open tickets or no reply yet): shows the exact search (where, query, dates) and the checker reruns it; if missing or contradicted, reword to what the search found or drop it.
- **A requested data pull:** when checked from its source (not a valid stamp under [Check once](#check-once)), the whole reply gets the blind check above.
- **A date or time** stated as fact: checked against the calendar or record in the home time zone from Your role (user-chosen dates and times are choices).

Every sourced fact carries its link or query under a `Claims` heading next to the draft. Mark recommendations clearly (for example, `Recommendation:`) so the checker separates judgment from sourced facts, while factual premises inside still need sources. Run the claims check script ([references/claims_check.py](references/claims_check.py)) on the exact text to be sent, including chat summaries. It requires a `Claims` heading, lists uncovered numbers, dates, times, and not-yet claims (not covered under `Claims` or `Not checked`), flags stale freshness dates past the window, flags bot-specific terms from that bot's optional `Must not be written` list (in its setup or operating guide Rules section), and lists open phrases (plus the voice skill's Words to avoid list) and uncited excuses. Direct double-quoted text and attributed third-party reported speech pass open-wording and not-yet checks; numbers, dates, times, `Must not be written` terms, and excuses stay enforced. The script checks completeness only, never truth, and the checker still reopens sources except where [Check once](#check-once) applies.

One exception: a bot's read-back of what only it can see (its own memory, saved routines in its own chat, or private-chat corrections with no accessible transcript) cannot be opened by any checker, so word it as that bot's own report (e.g., "Account A reports it removed 3 facts"), label it "Self-reviewed, not independently checked", and never call it checked.

## When a fresh checker isn't needed

A fresh checker runs on output that leaves the team, writes to Systems of record, or lists items to prove nothing is missing. Everything else gets a script check where a script settles it, otherwise a labeled self-review.

- **Full check:** required for anything leaving the team, writing to Systems of record (except bookkeeping-only writes under Script check), or proving completeness, and for any draft citing source facts (except reworked drafts under [Check once](#check-once) and read-covered or rebuilt lines in a Quiet report below). Working notes and scratch files are excluded. A draft or plan built solely from facts the person gave in chat may use a labeled self-review; read-backs of bot-private state use a script check for text match plus labeled self-review for whether it saved ([Clean up knowledge](../clean-up-knowledge/SKILL.md#apply)).
- **Labeled self-review:** allowed when not covered by Full check or when the person's yes or a later full check covers the same facts before action. Must carry the exact label "Self-reviewed, not independently checked" in what the person sees and never be called passed or checked. A yes covers only what the person saw, never unseen source facts or completeness lists.
- **Script check:** allowed for deterministic file or exact-text questions (byte-for-byte match, diff outside approved edit, post-write read-back diff from a system of record against approved text, a bookkeeping-only write to a system of record, or Check lines via [references/output_check.py](references/output_check.py)). A bookkeeping-only write changes only a marker the run itself produces, such as a window end or last-checked time, with no fact from any source; its script shows a diff against the prior version where only that marker changed, plus the post-write read-back. Any other change in the same write takes the full check, and a team spec line that requires a fresh checker for such writes wins. Workflow-specific mechanical style rules live in the calling skill's own script. Record the script and its output; if it cannot run or meaning matters, fall back to a full check, never a pass.
- **No change in a scheduled run:** covers a run a routine starts and a run started by a message or dated file from another bot's scheduled run. When a cheap check (script or one quick read per source) shows nothing changed by the skill's own change criteria (including due work when those criteria count it as a change, and anything the starting message names for this run; unreadable sources count as a change), write no dated file or summary except a Quiet report below, log one line naming each read run, and skip Verify. Write nothing to Systems of record on that path, not even a window or last-checked marker, so the next run starts from the last completed write.
- **Quiet report:** when the team spec handoff that started a quiet run says the sender waits (`Waits: yes`), reply with one line saying nothing changed, plus each line the starter's skill reads from every report. Carry a line with its stamp while that stamp is valid; otherwise carry it marked `carried from <date>` (where `<date>` is the date of the last completed report that settled the line) when the run's reads cover every source that settles it and show no change since that date, or rebuild it from those reads. The cheap check includes one quick read of each source that settles these lines. A line that cannot be carried or rebuilt is a change; a rebuilt line with today's values is not by itself a change, since the skill's own change criteria decide what counts as a change. Read-covered and rebuilt lines list their source and read time under `Claims`, pass [references/claims_check.py](references/claims_check.py), and carry the label "Self-reviewed, not independently checked" with no new stamp, so the next stage reopens them under [Check once](#check-once); no fresh checker runs. Reply the way the handoff came: to a message, by message to its sender; to a dated file, by writing the quiet report as the run's only dated file for the starter to read, so a routine-started run still never messages another bot ([Delegate work](../delegate-work/SKILL.md#scheduled-runs)).
- **Stop rule:** a `wording` fix that changes no number, date, name, or claim applies without a new fresh-checker round (re-run only any failed mechanical script). A `fact` fail gets at most one fix per item and two `fact`-fix rounds total; still-failing items move to `Not checked`, never guessed, and nothing is written while waiting on the person. A changed ask resets the count.

## Check once

Check each claim independently once; later stages check only what they add (new facts, wording, selection, completeness). Reopen any claim with a missing or expired stamp before daily briefs, status reports, handoffs (except a Quiet report under [When a fresh checker isn't needed](#when-a-fresh-checker-isnt-needed), whose unstamped lines the next stage reopens), or outputs leaving chat, showing check or read date and time in the home time zone.

- **Stamp:** generated by [references/stamp.py](references/stamp.py) (never hand-written by the model): `Checked: <who checked> <date and time, home zone> against <source link> (as of <source date>[, row <id>]); result <path>` (stored beside the run's record, never inside the deleted run folder). A bot never stamps its own check.
- **Trusting vs. rechecking:** Trust a stamp when its result opens with a pass, is within its Check windows limit (default if missing: same day for daily-changing figures and records, 14 days for product facts, 7 days for high-stakes facts), the source did not change after `<source date>`, no newer thread message bears on it, and meaning did not change. For a single-row lookup (never a multi-row count, sum, or aggregate), confirming that row has not changed since `<source date>` settles it without re-running the full query. Claims that something has not happened yet (such as not sent, no reply, or still open) never rely on a stamp: the last stage reopens their source right before send and logs that read time with [references/stamp.py](references/stamp.py). Otherwise run a full check.
- **High stakes:** Before customer-facing output or any money, pricing, terms, legal, security, or compliance claim (or custom kinds on Check windows), reopen the source once as late as possible. Before a system-of-record write, the writer's check covers each written fact (a same-run stamp counts).
- **Nested skills, rechecks, reworked drafts:** Nested skills name whether caller or callee runs Verify, never both. Rechecks, including each recurring refresh of the same unit such as a daily update, inspect only changed, newly written, and dependent claims, listing what changed and which dependent claims were rechecked while keeping prior passes intact. An unchanged claim keeps its stamp only when every Trusting vs. rechecking condition holds in full, including that the source did not change after `<source date>`; a claim whose source changed is rechecked, never marked "no change". On top of those conditions, the checker spot-checks one "no change" call per source against that source. Reworked drafts run labeled self-review during content iteration and one full check after content approval; post-pass style-only changes need only a visual check.

Enforced by: a check, the fresh checker fails an unreadable or expired stamp, and [Delegate work](../delegate-work/SKILL.md#a-handoff-message) carries the stamp line in its handoff template.

## Sent work is a different check

This skill grades drafts before sending; [Run the weekly bot review](../run-the-weekly-bot-review/SKILL.md#audit-part) grades confirmed deliveries.

## What good looks like

- Fresh checker had no part in the draft, never edited it, started only after deterministic scripts exited clean on exact outbound text (with a `Claims` heading present), reopened sources (except valid Check once stamps), checked unit isolation and all five Numbers and claims categories (blind-checked for figures and data pulls), ran [references/claims_check.py](references/claims_check.py) and any Check lines via [references/output_check.py](references/output_check.py), failed open, uncited-excuse, forbidden-term, stale-date, or stamp-reused not-yet gaps, and graded every point of What good looks like pass or fail (`fact` or `wording` plus `Before:`/`After:`).
- Every claim is either checked or in `Not checked` with source and reason; every `Checked:` stamp came from [references/stamp.py](references/stamp.py); proposed fixes carry valid Enforced by and Single home lines and do not restate content owned elsewhere; failed starts report exact errors; self-reviews carry the exact label and basis; drafts are graded before sending.

## Team spec

Reads: Your team and Systems of record, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

> **Numbers and claims in Account A's weekly update, by a fresh checker.**
> - Active seats: fail (`fact`, blind lookup for September returned 1,310, linked). `Before:` "1,240 active seats in September." `After:` "1,310 active seats in September."
> - "Call summary filed to Account A's page": pass (2 October entry found, linked).
> - "No open support tickets": fail (`fact`, fresh search found one opened yesterday, linked). `Before:` "No open support tickets." `After:` "One open ticket opened yesterday."
> - What good looks like, 'Check: at most 200 words': fail (`wording`, 240 words; no new checker round, re-run output check only). `Before:` "Account A has continued to expand across four offices." `After:` "Account A expanded across four offices."
>
> **Claims**
> - "Call summary filed to Account A's page": Account A's page (linked).
> - "Admins can turn the setting off": stamped via [references/stamp.py](references/stamp.py) on 20 Nov against admin docs (as of 19 Nov, row cfg-12); passed, 3 days old (inside 14).
>
> **Not checked**
> - "Partner discount tier"; not checked against: partner portal; why: person approved shipping before noon deadline.
