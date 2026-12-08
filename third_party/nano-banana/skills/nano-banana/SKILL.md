---
name: nano-banana
description: Generate Nano Banana images or edit and combine reference images in Grok Build.
---

# Nano Banana

Use the plugin’s `nanobanana` MCP at `https://nanobanana.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Nano Banana → Configure**.

Use `nanobanana_list_models` to choose a model for the requested output. Call `nanobanana_generate_image` for text-to-image. For edits or composites, pass the instructions and the reference images in `image_urls` to `nanobanana_edit_image`.

If a task is pending, pass its original ID to `nanobanana_get_task`. On success, return the image links from that result.

[Nano Banana service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/nano-banana-image/SKILL.md)
