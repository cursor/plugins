---
name: seedream
description: Generate or edit Seedream images, or decompose a supplied image into editable layers in Grok Build.
---

# Seedream

Use the plugin’s `seedream` MCP at `https://seedream.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Seedream → Configure**.

Check `seedream_list_models` for a model that supports the requested operation. Use `seedream_generate_image` for a new picture, `seedream_edit_image` with the original `image` and prompt for an edit, or `seedream_decompose_image` for layers.

Retrieve the original task with `seedream_get_task`. For a layer request, return the delivered layers along with the base image when present.

[Seedream service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/seedream-image/SKILL.md)
