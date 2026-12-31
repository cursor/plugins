---
name: qwen-image
description: Generate or edit Qwen Image pictures and resume an existing image task in Grok Build.
---

# Qwen Image

Use the plugin’s `qwen-image` MCP at `https://qwen-image.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Qwen Image → Configure**.

Check `qwen_image_list_models` if the model is unspecified. Use `qwen_image_generate` for a new picture or `qwen_image_edit` with `image_urls` and the edit prompt.

Use `qwen_image_get_task` with the original `task_id`. A null `finished_at` means the task is still running, even if `response.success` is false. Once finished, inspect `response.success` and return the delivered image links or the error.

[Qwen Image service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/qwen-image/SKILL.md)
