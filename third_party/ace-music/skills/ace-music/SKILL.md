---
name: ace-music
description: Create songs from a musical idea or supplied lyrics, and retrieve completed ACE Music tracks in Grok Build.
---

# ACE Music

Use the plugin’s `acemusic` MCP at `https://acemusic.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → ACE Music → Configure**.

Use `acemusic_get_capabilities` to check supported operations. For a new song, call `acemusic_generate_music` with the idea, or `acemusic_generate_custom_music` with the user’s lyrics, style and title.

Save the returned task ID and use `acemusic_get_task` for status or recovery. For `partial_failed`, return the surviving track links and identify the missing result. For `submission_unknown`, keep the task and trace IDs for reconciliation. For a cover, `acemusic_cover_audio` takes the audio ID of an owned track from a completed result.

[ACE Music service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/ace-music/SKILL.md)
