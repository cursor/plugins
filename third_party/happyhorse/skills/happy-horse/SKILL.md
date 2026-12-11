---
name: happy-horse
description: Generate HappyHorse video from a scene, animate a first frame, or edit a supplied clip in Grok Build.
---

# HappyHorse

Use the plugin’s `happyhorse` MCP at `https://happyhorse.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → HappyHorse → Configure**.

Check capabilities with `happyhorse_list_models`. Use `happyhorse_generate_video` with a text prompt, `happyhorse_generate_video_from_image` with `image_url` for a first frame, or `happyhorse_edit_video` with `video_url` and the edit instruction.

Save the task ID from the selected operation. Query it with `happyhorse_get_task` and return the delivered video link on success.

[HappyHorse service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/happyhorse-video/SKILL.md)
