### Eval

**You own the experiment design. Plan, blind, run, synthesize.** Scale the design to the change: skip full evals for mechanical fixes, and use only the controls that can change the merge decision.

**Non-negotiables for blinding:**

- No `eval`, `test`, `judge`, `experiment`, `rubric`, `score`, `compare`, `benchmark`, `candidate`, or `arena` in any directory, file, or prompt the candidate sees.
- The candidate prompt looks like an organic user request. State the goal, not the meta.
- No chain-eliciting cues. Don't ask the candidate to list which skills, principles, or files they applied. Ask for design notes generally and grade chain-following from code shape, not self-report.
- Sanitize directory and slug names. Use project-shaped names a user might pick.
- Don't tell the candidate other candidates exist.
- The judge can know it's judging but sees outputs by sanitized label only, never by model name.
- Comparing two variants: one judge scores both sets in a single pass on one scale, blind to which set each output came from. For pairwise judging, swap A/B order across two passes (count order flips as ties) to cancel position bias, and check whether winners are simply longer (verbosity bias).

**Before you trust the delta** (`principle-explain-the-number`):

- **Count the floor per task.** A task at 0 in every arm contributes a contrast of exactly 0, so the pooled effect is the responsive-task effect x `r/n`. Report `r`, and state the promote margin in responsive units: a 5 pp pooled margin at `r/n` = 1/2 is a 10 pp margin where the work can move.
- **Log why each run ended.** Report the stop-reason mix (submit / turn cap / error) beside every rate, and split the rate into `P(submit) x P(pass | submit)`. A capped run is not a failed attempt. An arm that shifts the submit rate is partly scored on reaching an answer at all.
- **Oversample the shared baseline.** In a `2^k` factorial or leave-one-out, the all-off cell enters every contrast at weight `1/2^(k-1)`. If it lands low by `d`, every main effect rises by `d/2^(k-1)`, all-on vs none rises by `d`, and the dose curve looks saturating. Give that cell 4x the per-cell runs (halves its SE), or report the fit without it.
- **Fresh seeds or it is not a replication.** Re-running the same `(task, arm, seed)` keys mostly reproduces individual outcomes, not the effect. Replicate on new seed indices, ideally a new task set.

**Steps:**

1. **Frame and preregister.** Freeze the variants, tasks, grading checks, exclusion rule, and promote threshold before running. Pair the variant against an unmodified control arm on identical `(task, model)` cells. Add a negative-control task when the edit could over-trigger or bloat unrelated work. For multi-part edits, run an ablation (minimal subset or leave-one-out) so dead clauses do not ride along. Define deterministic behavioral checks first; write a 3-6 criterion rubric only for subjective dimensions a judge must score, and hold both back from candidates.
2. **Set up sanitized environments.** Per-candidate working dir with the variant in place. Plant any context an organic task would have: a project skeleton, the skills the candidate would naturally read.
3. **Author organic prompts.** Use what a user would type. No leakage of what's being measured. Pilot baseline once to rule out ceiling or floor effects before scaling up.
4. **Spawn N parallel candidates** on different models per the **arena** skill's Phase B. Each works in its own sanitized dir with the same prompt per `(task, model)` cell. Run `k >= 2` independent trials per cell when stochastic variance could flip the verdict (report spread or `pass^k`, and call gaps inside noise inconclusive). Pick each subagent's reasoning level for the job, per the Subagents section. An agent that only dispatches, polls, or packs results runs on `claude-opus-5-5-medium-fast`.
5. **Grade deterministically first, then spawn one blinded judge** from a vendor other than yours, per the **arena** skill's Phase C (skip the judge when deterministic checks decide the outcome). Judge sees outputs by sanitized label and the subjective rubric only. Never a model name.
6. **Verify manipulation adherence and zero contamination from transcripts, not self-report.** Read each candidate's local transcript under the active workspace's `agent-transcripts/` directory (the system prompt names this path). Do not glob across `~/.cursor/projects/*/`. That crosses workspace boundaries and reads private chats from unrelated projects. Confirm treatment opened the variant and control never read sibling variants, git history, or other runs. Grade chain-following from the files really read plus output shape, never self-report. When dropouts or non-adherence occur, report intention-to-treat totals over all assigned runs before any per-protocol slice.
7. **Read every candidate output yourself** end to end. Compare to the judge's verdict. Disagreement means a model is biased or the rubric is ambiguous. When output quality is human-read prose or judgment, include blinded baseline-vs-variant pairs so the operator can judge quality directly. Synthesize.

**Reply:** variant under test, checks and rubric, per-candidate notes, judge's verdict (if run), blinded pairs (when prose or judgment matters), your synthesis, and a recommendation for whether to promote, trim, or reject the variant.
