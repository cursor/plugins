---
name: recall
description: "Reconstruct recent working context from available chat transcripts, live state, and the shared record, then return a tight current-state brief with confidence labels and safe citations. Works in any agent runtime. Use for 'recall my work on X', 'catch me up', 'what have I been working on', 'where did I leave off', before starting or resuming work."
disable-model-invocation: true
---

# Recall

**Before you start or resume work, rebuild the user's recent working context and hand back a tight capsule of where things stand now and what to do next.**

Keep it tight and on-topic. Read only what the in-scope threads need, then stop.

This skill is standalone. Use the tools of the current agent runtime. Do not require a vendor path, a model name, a connector, a slash command, or another skill. If a capability is missing, use the closest available equivalent and say so once in the brief.

Your context lives in two written records and one live check. Your chat history holds what you did and decided. The shared record holds what happened around the same code under other names: the symptoms users keep reporting, the fixes that shipped and got reverted, the errors still firing in production. The shared record lives in source control, the issue tracker, chat and issue channels, long-form docs, and error tracking. A feature with a long bug tail keeps most of its story there, so do not reconstruct it from transcripts alone. The live check tells you which claims still hold.

Find transcripts from the current runtime instead of assuming a vendor layout. Use the transcript path named by the runtime or its docs. If none is named, find the runtime's session or project storage without globbing across all user projects. Resolve the active workspace first. Read only folders whose slug or metadata points to that workspace. Do not glob across unrelated project folders. Do not read another project's transcripts without being asked. If no transcript store is reachable, say "No transcript store available" and continue with the shared record and live state.

1. Classify, then route. One specific prior chat to resume is the `session-pickup` playbook, not this. Turning habits into a durable skill is `automate-me`. A human-readable summary of your work is a different task. Recall loads working context across recent chats before you act. If the user already gave a full state capsule with paths, branch, and change, use it and skip the mining.
2. Lock the scope before searching. Pin the window, the topic if named, the workspace, and the sources available here. "Recent" is a real range, default the last 7 days. The workspace is the active one by default. State the scope back. Never quietly turn "all" into "recent N".
3. Mine chat history. Use parallel workers if the runtime provides them. Otherwise work sequentially in the main thread. If model choice exists, use a fast, cheap model for these workers. Otherwise use the current model. Tell each worker to order candidates by filesystem modification time, for example `ls -t` on Unix, and never by UUID or name. Grep the topic first, then read only matching chats and only their relevant regions. Skip the current chat plus obvious noise such as automated, eval, and test chats. Each worker returns the same schema, one block per chat: topic, the user's goal, decisions, open threads, struggles and corrections, artifacts such as PRs, tickets, and branches, each citing the chat UUID or local session id. For one or two chats, skip the fan-out and search directly. Raw transcripts stay with the workers. The main thread gets only their findings.
4. Sweep the shared record whenever the topic names a feature, file, subsystem, area, or bug. This is the default, not a judgment call, and "my work on X" does not exempt it. Spawn one investigator per available source in a mode that keeps connector access. Ask each "what's the current state, what's been tried and didn't hold, and what are users still reporting". Run them in parallel with the chat mining when the runtime allows it. If a source has no connector, skip it and record it as unavailable. A null result means no evidence found in that source at that time. It does not prove the event never happened. Skip this step only for pure activity recall with no named target, such as "what did I do this week", where your own history and live state are the entire answer.
5. Verify against live state. Take the PRs, branches, tickets, and incidents that mining and sweep surfaced. Check them with `git` and the forge CLI or API available here, such as `gh` when present. Never invent a PR number or ticket id. When the answer hinges on what an agent actually did, including the tools it ran, files it read, and errors it hit, read the full transcript, not a trimmed copy.
6. Reconcile conflicts and assign confidence before writing. Build a short claim list. For each claim, record the sources, the newest dated evidence, and one label: `confirmed`, `likely`, `disputed`, or `unknown`. `confirmed` means live state or a primary source states it now. `likely` means dated records agree and no live check contradicts them. `disputed` means sources disagree. `unknown` means no evidence was found or the needed source was unavailable. Never turn `unknown` into "none". Break ties in this order: live state, a dated primary source, the newest dated record, then chat recollection. A revert, reopen, or still-firing error outranks an older merge or fix. If the tie-break cannot settle it, mark `disputed` and write the disagreement in one line. Do not silently pick a winner.
7. Write the brief to the contract below. Group by thread. Stay on the named topic. Diagnose, do not only list symptoms. When evidence supports a symptom but not a cause, say "cause not established" and name the check that would establish it.

## Output contract

Lead with the capsule, then the thread status, then the problems, then the next move. Put coverage last only when a source was unavailable or a step was skipped. Deeper detail goes below or gets cut.

- **Capsule.** At most 5 bullets. What this work is and where it stands overall. End each bullet with `(confidence: <label>, <source>)`.
- **Threads.** One line each, prefixed with exactly one status tag: `[merged #N]`, `[open PR #N]`, `[in flight <branch>]`, `[verified, uncommitted]`, `[reverted #N]`, `[planned, not started]`, `[blocked]`, `[needs review]`, `[waiting on user]`, or `[superseded by #N]`. End each line with `(confidence: <label>, <source>)`. For `[blocked]`, name the blocker in the line. A thread with no tag is not done yet, so tag it.
- **Problems.** At most 5, the recurring ones. For each line, state the symptom, the mechanism when known, and what was tried and did not hold. Include the symptoms users keep reporting and any fix that shipped and was reverted. End with `(confidence: <label>, <source>)`.
- **Conflicts.** One line when sources disagree. Name both claims and the tie-break used. Omit when there is no conflict.
- **Next move.** The single most useful next action, concrete. It must follow from the highest-confidence unresolved item.
- **Coverage.** One line naming unavailable sources or skipped steps. Omit when everything ran.

An adjacent feature or ticket stays out unless it blocks this one. When the capsule and thread lines outgrow a screen, cut detail before you cut threads.

Write the brief in plain words and short sentences. Prefer the common word. Cut filler. Name one source per claim. Do not require another style skill to do this.

Sanitize before any output that leaves the current private session. Remove secret values, tokens, credentials, private keys, internal hostnames, customer data, and personal data. Never print a secret value. If a citation is sensitive, replace it with a local alias such as `chat A` and keep the mapping out of the output. Say what was redacted. When a brief stays in the private session, keep UUIDs and source IDs so the human can check them.

**Reply:** the brief, to the contract above.
