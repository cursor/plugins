---
name: veo
description: Create Veo videos from text or image references and upscale a finished clip in Grok Build.
---

# Veo

Use the plugin’s `veo` MCP at `https://veo.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Veo → Configure**.

Choose the model with `veo_list_models`. Use `veo_text_to_video` with a scene description or `veo_image_to_video` with the prompt and `image_urls`.

Retrieve the original task with `veo_get_task`. If the user requests a 1080p upscale, pass the finished clip’s `video_id` to `veo_get_1080p`. Use the new task ID to track the upscale.

[Veo service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/veo-video/SKILL.md)
