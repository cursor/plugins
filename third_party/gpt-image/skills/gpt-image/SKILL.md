---
name: gpt-image
description: Create or edit images with GPT Image, or retrieve an existing image request in Grok Build.
---

# GPT Image

Use the plugin’s `openai` MCP at `https://openai.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → GPT Image → Configure**.

Use `openai_list_image_models` to select an available image model. Call `openai_generate_image` for a new picture. Call `openai_edit_image` with `image` and `prompt` to edit a supplied picture.

If the tool returns a `task_id`, pass its value as `id` to `openai_get_task`. Use `trace_id` when recovering by trace instead. If `finished_at` is null, continue with the same request. Once finished, return the image data or report the error.

[GPT Image service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/gpt-image-2/SKILL.md)
