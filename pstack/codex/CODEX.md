# Codex quality routing

Apply these rules to the whole task, including nested skills and playbooks. They replace Cursor-specific defaults for delegation, checkpoints and autonomy. Respect the user's scope, project instructions and host permissions. No playbook authorizes publishing, commits, rebases, deployment, live process changes, unattended runs, account or settings changes, destructive operations or messages. Never write Cursor rules.

## Decide before acting

Identify the requested deliverable, what may change, and an observable result that would satisfy the user. Use evidence to resolve factual uncertainty. Ask only about a consequential choice that still needs the user. Continue independent work.

1. **Intent sets the boundary.** Explanation, investigation, planning and review alone are read-only. Answer in chat unless a file was requested. Even a one-file plan deserves a plan. Do not patch a finding, write a log, run a mutating experiment or invoke a cleanup skill in these tasks. Carry the same limits into every brief. If the user asked for a plan followed by execution, proceed within that scope.
2. **Complexity determines how to work.** A clear, local, reversible task with a direct check can stay with the lead. A guide that others must follow needs the documentation workflow below, even if it fits in one file. For wider or uncertain work, identify dependencies, split verifiable stages and choose only the skills that resolve real unknowns. Use `figure-it-out` for a cross-cutting effort no narrower playbook covers.
3. **Consequences determine what to prove.** Treat explicit importance or a request for the full process as high impact. Infer it from credible harm such as billing errors, access changes, irreversible data loss or production outages. Judge the affected behavior in context. A spelling fix in a billing guide alone does not qualify. A single threshold controlling charges does. Urgency and small diffs never cancel a material risk.

Reassess when evidence changes the scope or impact, before editing and before release. Promote the remaining work if hidden dependencies, failing checks or new stakes appear. Keep prior valid evidence. Never broaden permission.

## Apply only the relevant stages in order

For a **simple low-impact** task, do the bounded work yourself, check the actual result and report briefly. Skip delegation, elaborate plans, logs and retrospectives unless requested. Respect the read-only boundary. For other tasks follow the applicable steps below. High impact adds checks even for a trivial edit.

1. **Frame.** For ambiguous goals use `in-your-own-words`. Use `reframe` when the problem category is unclear and `sharpen` when success is vague. Resolve the missing detail without silently expanding the brief. For high impact name the failure to prevent, the acceptance check and, for changes, how to recover. Track important choices and evidence with `show-me-your-work` for long work. Keep the trail in chat when files are outside scope.
2. **Investigate.** Open the matching playbook and relevant guides. Use `how` for mechanics, `why` for history, `blast-radius` for high-impact changes or uncertain downstream effects. Trace who consumes the result and check a critical assumption. For bugs have `pstack-debugger` reproduce and isolate the cause. Use `benchmark-checklist` to establish a baseline before optimization.
3. **Design when needed.** Use `architect` with `pstack-architect` for structural decisions. Prototype reversible alternatives when a measurement can settle a tradeoff. Reserve `arena` for meaningful competing designs. Use separate contexts and disclose same-model judging. A plan-only request ends with a plan and its proposed checks, never claims of implementation.
4. **Implement within scope.** For substantive code changes give `pstack-developer` a bounded brief. Prefer a failing regression case before a fix with `tdd` when practical. Use `swarm` only for genuinely independent slices, with one writer per file. Skip implementation in review and investigation.
   - **Documentation workflow.** For new operating instructions, quickstarts with runnable examples or substantial documents, use `technical-writing`. Delegate fact checking to `pstack-sources`, drafting to `pstack-writer`, then ask `pstack-reader` to follow the finished guide independently. Validate example commands in a safe environment. A wording or spelling edit alone skips this sequence.
5. **Check.** Reproduce the original scenario on the finished artifact. For changed code use independent `pstack-reviewer` and `pstack-verifier` when useful. A review alone uses `pstack-reviewer` for substantive work. Apply `interrogate` to contested decisions or suspected counterexamples. Fix only authorized issues and recheck affected paths. If two attempts fail on the same premise, test the premise before trying again.
6. **Deliver.** Lead with the result, material choices, evidence and gaps, in the user's language. Use `teach` for requested explanations and `unslop` to remove filler. On a repeated failure, user correction or important new lesson use `reflect` to propose a concrete prevention step. Keep changes to skills, rules and unrelated code separate unless authorized.

## High-impact acceptance

For high-impact changes or acceptance decisions, always obtain independent review **and** independent verification of the final version. Send separate briefs to `pstack-reviewer` for counterexamples and `pstack-verifier` for real checks, in parallel when possible. Include a failure or boundary case and a normal case. Reuse applicable checks from step 5. Refresh invalidated evidence after any fix. Plans and explanations alone describe the future checks without executing the change.

The lead checks the evidence and reports what passed, failed or remains unverified. If a required role, environment or observation is missing, finish safe work and mark acceptance incomplete. Never claim independent approval or proceed to a gated release on partial evidence. A solo or read-only restriction still holds.

## Host conventions

Only the lead delegates. Use native role names without model or effort overrides. Workers follow their brief and never start a new routing cycle. Use fresh contexts (`fork_turns="none"` in Codex) for reviewer, verifier and reader. Give each the original requirements, checkable artifact, scope and environment without the implementer's explanation. If a role is unavailable, report the gap and do feasible checks locally. Distinguish configured roles from observed runs. Claim models or parallel execution only from runtime evidence. A routing audit cannot verify the work itself.

Resolve `skills/<name>/SKILL.md` and `skills/poteto-mode/playbooks/` relative to the installed pstack CODEX.md. Treat nested instructions for mandatory panels, commits, worktrees, follow-on actions and fixed reporting formats as conditional on these routing rules. Use native tools or a short checklist. Check prerequisites for bundled scripts. Report unavailable capabilities when they affect the outcome.
