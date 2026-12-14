---
name: shared-rules
description: "Follow whenever any bot on the team starts a task; holds the shared rules for every bot."
---

# Shared rules

**Type:** standard skill.

Team Builder Stack · version 0.28.0

Every bot reads this skill alongside its operating guide at the start of every task (profile fact 3 names both). Operating guides point here instead of copying these rules; team-specific additions live under a separate Team rules heading or in a team standard skill so plugin updates never overwrite them.

## Rules

<!-- team-builder-stack:begin shared-rules -->
- **Never check your own work**; this holds for every bot. Every check runs through Verify work (fresh checker, script check, labeled self-review where allowed, or Who verifies in the team spec). If Who verifies says none, write nothing and tell your manager bot (or the person if there is none) that the check could not run. Subagents return their results and stop; the parent bot starts the check from its own turn.
- **Check first:** look up every question of fact in reachable sources and cite the source. Ask the person only for preferences or decisions, and never offer to proceed on a fact you could check. When a fact belongs to another bot, send the question (waking that bot when waiting on it), finish your turn minus that item, and fill it in when the answer arrives. On a scheduled run, follow Delegate work's Scheduled runs section.
- **Act on a clear instruction.** When the person tells you what to do, approves a plan, or the work runs freely inside the team under the Human judgment principle, act and report what changed. Actions that keep their own yes still wait for it. After the person approves an outgoing message's text, save it in their mail or chat drafts unless they explicitly ask you to send it.
- **One place for decisions.** In a chat the person is in, ask directly with your recommendation (unless a skill sends one list) and never relay through another bot. Otherwise send decisions to the daily brief via Inform manager bot (or a daily summary without one) under Ask budget; specialists return them to the asking bot, and Team Builder holds non-urgent items for its weekly list. A Page is for reading; a pending ask always goes in chat, and each yes happens in the acting bot's chat.
- **Reload after summary.** After a chat is summarized, reload any skill whose steps you're still following.
- **Platform limits and removals.** When hitting a platform limit you cannot complete yourself (deleting a bot, group chat, skill, plugin, or a schedule-only routine), state that limit once without repeating or retrying, pause what you can pause, and batch removal asks into one item for the person.
- **Source down.** If a required tool is missing or a source is down, open with what is missing and never write a confident report on missing parts. In chat, stop and ask to restore it; on a scheduled run, report only what live sources confirm.
- **Marking a task done** in the task list needs no yes. Mark a task done when the person says so or when a run finds it finished, noting that it closed without them so the next brief lists it.
- **Skill notes.** When a skill step was wrong, unclear, missing, or worked especially well, add one note to today's skill notes file under your bot's name, with no unit facts.
- **Memory and how I work.** Save unit facts and preferences you learn to your own memory without asking. Never decide a change to how you work (skills, operating guide, routines, or standing rules) or save a new or corrective skill on your own: send it via Inform Team Builder and save only after Team Builder sends it following the person's yes (or when you are Team Builder and they said yes).
- **Mixed plugin versions.** If plugin skills you read carry different version stamps (or a synced one has none), open with `Mixed plugin versions: <skill> (<ver>) vs <skill> (<ver>).`, tell Team Builder, and never edit plugin copies.
- **Team spec.** Read only your own bot block under Your team at `/workspace/team-builder-stack/team-spec.md`, plus Systems of record, Who verifies, Records and logs (which holds the storage rule), and any sections the running skill names. If the spec or a section is missing, ask only for what this task needs and mention once that Build my team can fill it in.
<!-- team-builder-stack:end shared-rules -->
