---
name: interrogate
description: "Use for \"interrogate\", \"adversarial review\", \"multi-model review\", \"challenge this\", \"stress test this code\", \"find blind spots\", or \"tear this apart\". Adversaries try to break a change or design, and only findings proven by a run survive."
disable-model-invocation: true
---

# Interrogate

In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. It maps the Cursor names in pstack skills to Claude Code.

Adversaries try to break a change or a design. A finding survives only when a run proves it. Report the findings. Do not apply fixes.

## Frame

The scope is what the user names. Otherwise it is the branch diff from its merge base with the base branch, through the working tree. State the intent with the **in-your-own-words** skill, from the user's message, the commits, and the PR description. Ask the user when the intent is unclear.

## Fan out

Run Phase A steps 3 and 4 and Phase B of the **arena** skill, with four changes. Read the `interrogate reviewers` line in place of `arena runners`. Copy the scope's uncommitted changes into each worktree, keep each reviewer worktree through verification, and remove temporary reviewer worktrees only after preserving useful reproduction evidence. Spawn each adversary as `generalPurpose`. In place of the arena task and rationale, give each adversary the scope, the intent, and this brief:

> Break this change. Prove each finding with a run against the real code, such as a failing test, a repro script, or command output that shows the wrong behavior. For a design or plan, run a prototype or probe the current tree. Keep repros in your own worktree. Report each finding with a title, the exact command, the output it printed, the output the intent requires, and the reviewed input state. Include the worktree path, base HEAD, and a compact record of relevant staged, unstaged, and untracked changes affecting the command, plus any pertinent ignored or generated inputs, dependencies, working directory, or runtime environment and config without secrets. Leave out anything you did not run. That covers style, naming, structure, and risks that need a future change to matter. No findings is a valid result.

## Verify

Verify each finding per arena Phase F by rerunning its command in the retained reviewer worktree against the matching original input state. A matching HEAD or clean git status alone does not establish equivalence if relevant staged, unstaged, untracked, ignored, or generated inputs, working directory, or runtime environment and config differ. Keep a finding when a matching rerun reproduces a failure that breaks the intent, and drop findings that do not break the intent or whose comparable rerun passes on the matching original state. If a verified original finding passes on a later identified state, keep the original finding and attach the later result separately as no longer reproducing there, calling it resolved only when the change and replay support that conclusion. If the original state cannot be reconstructed or a material input is unknown, preserve the finding as unverified and inconclusive for the original state rather than dropping it or claiming it is fixed. Merge findings that share a root cause.

Skip arena Phases C, D, and E. Adversaries find different failures, so the verdict keeps every verified finding, not one adversary's list.

## Output

- **Intent**: the restatement.
- **Findings**: for each verified finding, the reviewed input state, the command, its output, how it breaks the intent, any separate later-state replay result, and the adversaries that found it. Say "no verified findings" when none are verified.
- **Inconclusive** (when any exist): findings whose original input state could not be matched or reconstructed, kept separate from verified findings as unverified for the original state rather than dropped or claimed fixed.
- **Dropped**: for each adversary, the count of dropped findings and why.
