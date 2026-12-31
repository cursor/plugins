---
name: kling
description: Generate a Kling video from a prompt or reference frame, or extend an existing Kling clip in Grok Build.
---

# Kling

Use the plugin’s `kling` MCP at `https://kling.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Kling → Configure**.

Use `kling_list_models` to check available models. For a scene description use `kling_generate_video`; for a starting frame, supply `start_image_url` and the prompt to `kling_generate_video_from_image`.

Follow the original task ID with `kling_get_task`. For a requested extension, take the `video_id` from the finished video and pass it with the new prompt to `kling_extend_video`. Track the extension using its own task ID.

[Kling service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/kling-video/SKILL.md)
