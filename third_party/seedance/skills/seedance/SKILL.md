---
name: seedance
description: Create Seedance videos from text, first and last frames, or reference media in Grok Build.
---

# Seedance

Use the plugin’s `seedance` MCP at `https://seedance.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Seedance → Configure**.

Use `seedance_list_models` to select a compatible model. Use `seedance_generate_video` for a text prompt. For frame-guided generation, use `seedance_generate_video_from_image` with `first_frame_url` and an optional `last_frame_url`. For reference-image mode, supply `reference_image_urls` separately from the frame inputs.

Use `seedance_get_task` with the original task ID to resume or retrieve the finished clip.

[Seedance service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/seedance-video/SKILL.md)
