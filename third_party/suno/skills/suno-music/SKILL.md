---
name: suno-music
description: Use the Suno MCP in Grok Build to create a song from a prompt or retrieve the tracks from an existing Suno task.
---

# Suno

Use the plugin’s `suno` MCP at `https://suno.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Suno → Configure**.

If the user already has a task ID, pass it directly to `suno_get_task`. For a new song, call `suno_generate_music` once with the user's prompt. Set `instrumental` to `true` for music without vocals. Use `suno_list_models` when you need the available model names. Generation uses Ace credits.

Keep the returned `task_id`. Query that same ID with `suno_get_task` while `mcp_task_polling.should_poll` is true, including after an interrupted chat. On success, return the completed tracks’ titles and audio links. On failure, report the error and the original task ID.

[Suno service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/suno-music/SKILL.md)
