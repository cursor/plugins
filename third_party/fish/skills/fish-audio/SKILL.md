---
name: fish-audio
description: Synthesize speech from text with a saved voice or an authorized audio reference and retrieve the resulting Fish Audio file in Grok Build.
---

# Fish Audio

Use the plugin’s `fish` MCP at `https://fish.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Fish Audio → Configure**.

Check available speech models with `fish_list_models`. Pass the script as `text` to `fish_generate_audio`. For a saved voice use `reference_id`. For a one-shot voice reference, provide `reference_audio_url` and the matching verbatim `reference_text` together, and omit the saved voice ID.

If the call returns a task ID, use `fish_get_task` with the same ID. Follow `mcp_task_polling.should_poll`. When `is_complete` is true, share the returned audio link. When `is_failed` is true, report the task error.

[Fish Audio service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/fish-audio/SKILL.md)
