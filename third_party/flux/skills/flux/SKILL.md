---
name: flux
description: Generate Flux images or edit a supplied image with a text instruction in Grok Build.
---

# Flux

Use the plugin’s `flux` MCP at `https://flux.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Flux → Configure**.

Use `flux_list_models` to choose a generation or editing model. Call `flux_generate_image` with `prompt` and a supported `size` (for example, `1024x1024` with `flux-dev`). For an edit, pass the original `image_url`, edit prompt and size to `flux_edit_image`.

Keep the task ID returned by the requested operation. Query it with `flux_get_task` and return the finished image links.

[Flux service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/flux-image/SKILL.md)
