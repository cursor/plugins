# Codex quality routing

Use this mapping throughout pstack, including nested playbooks. It replaces Cursor model rules, worker prompts and plugin commands. Keep user scope, repository instructions and host permissions. A playbook does not authorize commits, publishing, deployments, messages, account changes, destructive operations or unattended runs. Skip out-of-scope actions and finish local checks. Never write Cursor rules.

## Orchestration

The lead owns acceptance criteria, integration, review and final evidence. Use the installed named Codex agents below for the relevant stages when permitted. Each is a separate task with a bounded brief. Use the role name as the agent type if available. Agents are leaf workers. If the host offers only generic agents, pass the matching instructions and supported model/effort from the TOML under ~/.codex/agents (or CODEX_HOME/agents), without copying the lead's history. Disclose fallback. If delegation or the requested model is unavailable, do the work locally and mark missing independent checks. Never claim a model or parallel review based on a plan.

- Investigation and bug fix: use pstack-debugger to reproduce the issue and isolate the mechanism with evidence. Reproduce on the original surface before changing code. Delegate a minimal fix with a failing regression check to pstack-developer. Re-run the same reproduction after the fix.
- Feature, refactor, performance: use pstack-architect for design or changes across boundaries. Get a baseline before optimization. Delegate bounded changes to pstack-developer. Use one writer per file.
- After implementation, commission pstack-reviewer and pstack-verifier independently, in parallel when permitted. Give each the original requirements, artifacts and test environment, withholding the implementer's rationale until their first assessment. Resolve findings and recheck the changed paths. A review alone uses pstack-reviewer.
- Technical documents: apply the technical-writing skill. Use pstack-sources to ground claims, pstack-writer to draft, then pstack-reader to follow the finished guide from a reader's perspective without the author's notes. Correct failures and repeat affected checks. Pure copy edits only need pstack-writer.
- Arena and interrogate: independent alternatives and a fresh reviewer. Explain when all roles use the same model. Swarm: disjoint work packages for pstack-developer. Do not invent a cross-vendor panel.

## Host conventions

Resolve sibling skills from skills/<name>/SKILL.md under this adapter. Use native shell, UI and planning tools or a short checklist. Replace unavailable Cursor commands with equivalent local checks where possible. Check platform prerequisites before using bundled tools. Report unavailable capabilities. Use the conversation language. Provide observed before/after evidence, decisions, remaining uncertainty and any missing role. Avoid unnecessary work for simple questions.
For a task with a clear limit, stop after the requested acceptance criteria are checked.
