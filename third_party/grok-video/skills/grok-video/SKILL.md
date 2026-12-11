---
name: grok-video
description: Generate Grok video from text or animate a supplied image and retrieve the clip in Grok Build.
---

# Grok Video

Use the plugin’s `grok` MCP at `https://grok.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Grok Video → Configure**.

Choose the model with `grok_list_models`. Use `grok_text_to_video` with a scene description, or `grok_image_to_video` with `image_url` and any requested motion. Check that the selected model supports that input.

Use `grok_get_task` with the original task ID, including after a timeout. Return the completed clip or the terminal error.

[Grok Video service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/grok-video/SKILL.md)
