---
name: wan
description: Create Wan video from a scene description or animate a supplied first frame in Grok Build.
---

# Wan

Use the plugin’s `wan` MCP at `https://wan.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Wan → Configure**.

Check `wan_list_models` for supported inputs and resolutions. Use `wan_generate_video` for a scene description. For a first-frame image, use `wan_generate_video_from_image` with `image_url` and a prompt describing the motion.

If the tool returns a task ID, keep it and query `wan_get_task` until the operation finishes. Return the resulting video link or the task error.

[Wan service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/wan-video/SKILL.md)
