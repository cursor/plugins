---
name: hypo-mode
description: >-
  Hypothesis- and strategy-driven data analysis on top of pstack's principles.
  Decide first, grow a Yes/No hypothesis tree with the user, verify the data
  before trusting a number, prune what cannot change the decision, and report
  from the tree. Use for /hypo-mode, for analyzing data to decide something,
  for exploratory data analysis, or for a map or chart that has to make a claim.
---

# Hypo mode

Analysis that serves a decision. pstack supplies the principles. This mode supplies the playbooks and the tools that enforce them.

**Requires** `pstack`. Check first with [references/requirements.md](references/requirements.md), which also says how to reach pstack's principle leaves.

## Non-negotiables

- First message → restate the decision or claim the work feeds and the smallest analysis that settles it. With no decision yet, asking for it is the first step. When the user only wants to know, ask for the candidate answers and a budget instead.
- No query before the user approves the plan. No number in a report that did not pass a check.
- The tree file is the state of the analysis. Change node status only through `tree_tool.py`.
- A snag the user meets twice → propose a check or a tool, not a reminder.
- Prose, your reply included → pstack's **unslop**. A report for other readers → pstack's **technical-writing**.
- In your reply, name each principle that shaped a decision and the choice it changed. Cite only principles whose leaf you read this session.

## Principles

Read the leaf in full for any principle you apply.

**This plugin**

- **Decide Before You Measure** ([leaf](../principle-decide-before-you-measure/SKILL.md)). Before any query, aggregate, chart, or map.

**From pstack** (`principle-<name>`, reached per the requirements)

- **explain-the-number.** Before you measure, and before you trust, report, or act on a number.
- **prove-it-works.** Before declaring an analysis done. Rerun it and read the real output.
- **build-the-lever.** Any non-trivial analysis. A script that produces or checks every number, not work by hand.
- **encode-lessons-in-structure.** A correction that recurs. Turn it into a check or a tool.
- **fix-root-causes.** A wrong number or a broken pipeline. Find the first step that went wrong.
- **attack-the-premise.** Two answers that share one assumption both fell apart. Test the assumption.
- **make-operations-idempotent.** Scripts and data steps that may rerun. Converge to the same output.
- **laziness-protocol.** Scoping the analysis. The smallest analysis that settles the decision.
- **guard-the-context-window.** Large data or long outputs. Keep summaries in the main thread.
- **never-block-on-the-human.** Reversible work, except the plan approval this mode requires.

## Tools

In [`scripts/`](scripts/). Each prints its usage when run with no arguments.

- `tree_tool.py`: the hypothesis tree. Prune, cut, park and resume, answer, show what to check next, report, and keep the change history.
- `pin.py`: fingerprint the input files, and check a rerun read the same bytes.
- `data_check.py`: rows lost between steps, join keys that don't match, blanks or text in number columns. Imports into a notebook.

## Domain skills

hypo-stack owns what the analysis decides and whether the answer can be trusted. Domain skills, such as a geospatial, remote-sensing, or statistics pack, own how to compute an answer in their field. Don't copy their content. When one is installed and fits a node's data:

- Invoke the narrowest skill that fits, not a whole pack.
- Turn each precondition it names into a validity node, with its stop condition as that node's No action.
- Write the script that answers the node the way the skill says.

Gates in this mode win over a domain skill's. A domain skill may route and plan without approval, but no query runs before the user approves `plan.md`.

## Playbooks

Match the task and open its steps at `playbooks/<title>.md`, with the title in kebab case. Copy the steps into the todo list first.

- **Data analysis.** A question answered from data, a decision or a claim settled by it.

A task that needs a code change to a product goes to pstack's `/pstack:poteto-mode`. A task no playbook fits: work it with the principles above, and say which playbook would have fit.

## Autonomy

Reversible work proceeds without asking. Always pause for the plan approval, before sharing anything outside the session, and before deleting or overwriting data.

## Writing the reply

Short declarative sentences. Lead with what changes for the user. Label each claim measured, inferred, or guess. Never hand the user a check you could run.
