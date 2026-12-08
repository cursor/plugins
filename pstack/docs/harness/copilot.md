# pstack in GitHub Copilot

pstack skills use Cursor names. In GitHub Copilot, read this file once per session, then map each Cursor name in a skill with the tables below. It covers the Copilot CLI and the GitHub Copilot app (Desktop App). A row that starts with "Desktop App:" or "CLI:" applies only there. `<pstack>` means the folder that holds `skills/` and `docs/`. If a Cursor field has no row, drop it and say so. Never pass a field or value the tool schema rejects.

## Tools

| Cursor | GitHub Copilot |
| --- | --- |
| `Task` | `task` |
| `AskQuestion` | `ask_user`. It is absent when the session disables it, such as with `--no-ask-user` or in `-p` mode, so ask in plain text. |
| Open a todolist, or copy steps into the todolist tool | Insert one row per step into the `todos` table with the `sql` tool, and update its `status` (`pending`, `in_progress`, `done`, `blocked`) at each phase. If the session has no `sql` tool, keep the list in your reply. |
| Run another pstack skill (`/name` or "the **name** skill") | `view` `<pstack>/skills/<name>/SKILL.md` and follow it. The `skill` tool does not list most pstack skills. When you tell the user to type it, write `/<name>`. |
| `Grep`, `Glob` | `grep` or `rg`, and `glob`. Use `bash` with `rg` when the session has none of them. |

## Subagent fields

| Cursor | GitHub Copilot |
| --- | --- |
| `subagent_type: generalPurpose` | `agent_type: "general-purpose"` |
| `poteto-agent`, `comment-sicko` | `agent_type: "pstack:poteto-agent"`, `agent_type: "pstack:comment-sicko"` |
| The `model:` line in `poteto-agent`'s file | The Copilot copy has no `model:` line, so the agent runs on the session model. Pass `model` and `reasoning_effort` on every `task` call that spawns `pstack:poteto-agent`, mapped with the Models table. |
| `readonly: true` | `agent_type: "explore"` when the worker only reads and searches. It has read-only tools and runs on a fast, small model unless you pass `model`. When the worker must run commands, use `general-purpose`, say "do not edit files" in the brief, and check `git status` afterward. |
| `readonly: false` | `general-purpose`. It keeps the session's MCP servers. |
| `environment: "cloud"` | Desktop App: `create_session` with a `kickoff` that holds the brief, `model`, and `reasoning_effort`. The child runs in its own git worktree and reports back to you. Add `execution_location: "cloud"` only when the step needs a remote machine. CLI: run `git worktree add <path> <branch>` with `bash`, then `task` with the path in the brief, and tell the worker to work only there. In both, name the branch or commit the worker checks out. |
| `environment: "local"` | Omit. |
| `cloud_base_branch: <b>` | Desktop App: `base_branch: "<b>"` on `create_session`. CLI: check out `<b>` in the worktree, or tell the worker to check it out first. |
| `run_in_background: true` | `mode: "background"`. Copilot tells you when the agent finishes. Read its result with `read_agent`. |
| `resume` | When the earlier agent is still listed by `list_agents` as idle or running, send the follow-up with `write_agent`, then `read_agent`. Otherwise spawn a new agent and paste the earlier result into its brief. |
| `file_attachments` | List the paths in the brief. |

## Models

| Cursor | GitHub Copilot |
| --- | --- |
| `claude-<family>-<major>-<minor>-<effort>[-fast]`, such as `claude-opus-5-5-xhigh-fast` | `model: "claude-opus-5.5"` and `reasoning_effort: "xhigh"`. Drop `-fast`. |
| `gemini-4-neon-<effort>`, such as `gemini-4-neon-xhigh` | `model: "gemini-4-neon"` and `reasoning_effort: "xhigh"`. |
| A `gpt-` or `grok-` slug | The `model` value with the same family and version, and its effort as `reasoning_effort`. |
| A mapped `model` that is not in the `task` tool's `model` list, such as any Fable model, or an effort that the schema does not list for that model | Omit that field so the agent runs on the session model or its default effort, and say so. |
| `auto` or `inherit-parent` | Omit `model`. |
| The `pstack-models.mdc` rule, `~/.cursor/rules/pstack-models.mdc` | The block between `<!-- pstack-models:start -->` and `<!-- pstack-models:end -->` in `~/.copilot/copilot-instructions.md`, or `$COPILOT_HOME/copilot-instructions.md` when `COPILOT_HOME` is set. The CLI and the Desktop App load that file into every new session, so the role lines are already in context. If they are not, read the file. If the block or the role's line is missing, use the skill's default slug. |
| A role value `<model> <effort>`, such as `claude-opus-5.5 high` | `model: "claude-opus-5.5"` and `reasoning_effort: "high"`. |

## setup-pstack

Copilot loads `~/.copilot/copilot-instructions.md` into each new session in the CLI and the Desktop App, so `setup-pstack` writes its rule there as a marked block. Copilot loads files in `~/.copilot/instructions/` only for matching file paths, so do not use them. Follow its steps with these changes:

- Detect. The detected models are the `model` values that the `task` tool schema lists, each with an effort from the `reasoning_effort` values the schema allows for it. Write a real model as `<model> <effort>`, such as `claude-opus-5.5 xhigh`. The effort is the last token, so the budget step works as written. Never write `fast` or `max`.
- Load. Read the current rule from the marked block. Map the Cursor slugs in step 2 with the Models rows, so `gemini-4-neon-high` is `gemini-4-neon high`.
- Defaults. Map each default slug with the rows above: `claude-opus-5-5-xhigh-fast` is `claude-opus-5.5 xhigh`, `claude-opus-5-5-high-fast` is `claude-opus-5.5 high`, `claude-fable-5-2-high` is `inherit-parent` unless the `model` list has a Fable model, and `gemini-4-neon-xhigh` is `gemini-4-neon xhigh` when the `model` list has `gemini-4-neon` with `xhigh`, else `inherit-parent`.
- Write. Put `<!-- pstack-models:start -->`, the comment lines, the `# defaults: 3` line, the `# budget` line, one line per role from step 5, and `<!-- pstack-models:end -->` in `~/.copilot/copilot-instructions.md`, with no frontmatter. Replace only the old block, or append the block when the file has none, and create the file when it does not exist. Never change text outside the block. Never put the role lines in `.github/copilot-instructions.md` or `AGENTS.md`.
- Confirm. The rule applies to new sessions. In the CLI, start one with `/new`.

## Paths

| Cursor | GitHub Copilot |
| --- | --- |
| `.cursor/skills/`, `~/.cursor/skills/` | `.github/skills/`, `~/.copilot/skills/`. Copilot also reads `.agents/skills/`, `.claude/skills/`, and `~/.agents/skills/`. |
| `~/.cursor/plugins/`, `.cursor-plugin/plugin.json` | `~/.copilot/installed-plugins/<marketplace>/pstack/`, or `~/.copilot/installed-plugins/_direct/<source>/` for a direct install, and `plugin.json` |
| `.cursor/rules/*.mdc`, always-applied rules | `.github/copilot-instructions.md`, or `AGENTS.md` when the project uses it. For a rule that applies to some files, `.github/instructions/<name>.instructions.md` with an `applyTo` glob. Copilot never reads `.mdc` files. The model rule is the exception. See Models. |
| `https://github.com/cursor/plugins/blob/main/pstack/<path>` | `<pstack>/<path>` when that file exists. The plugin ships the skills, `docs/guide/`, and `README.md`. Read the local copy and never fetch it. Give the user the URL when they need a link. |
| Transcripts in `~/.cursor/projects/<slug>/agent-transcripts/` | `~/.copilot/session-state/<session>/events.jsonl`. The current session's folder is the "Session folder" path in your context. Otherwise use the newest folder whose `workspace.yaml` has this workspace as `cwd`. Read only this workspace's sessions. When the session has `session_store_sql`, it can query past sessions. |

## Cursor-only features

GitHub Copilot has no Bugbot, Cursor cloud agents, webhook routines, or `update_state`. The CLI has no automations. When a step needs one, put one line in your reply, `Skipped in GitHub Copilot: <step>. <reason>.`, then go on to the next step. Do not stop, ask, or retry. When a later step needs what the skipped step made, such as a URL or a key, leave a placeholder and name it in the line.

| Cursor | GitHub Copilot |
| --- | --- |
| A scheduled Cursor Automations routine | Desktop App: `save_workflow` when each run starts a new session, with `interval` or `cron_expression`. `save_session_automation` when each run wakes this session. CLI: skip with the line. |
| `update_state` routine calls, `api2.cursor.sh/automations` webhooks, webhook routine wakes, and `SendToUser` secret requests | Skip with the line. |
| Bugbot | Bugbot comments on a GitHub PR are ordinary review threads, so triage them with the forge command that the step gives. Skip a step that starts, waits for, or configures Bugbot when the PR has no Bugbot check or comment. |
| Cursor cloud agents | `environment: "cloud"` maps as in Subagent fields. Skip a step that needs the cloud agent itself, such as its dashboard status. |
| A built-in PR tool | Desktop App: `create_pull_request` for this session's branch. CLI: the forge command that the step gives, such as `gh pr create`. That is not a skip, so write no line. |
