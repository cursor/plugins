---
name: midjourney
description: Create Midjourney images, upscale or vary an existing result, and resume an image task in Grok Build.
---

# Midjourney

Use the plugin’s `midjourney` MCP at `https://midjourney.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Midjourney → Configure**.

For a new image call `midjourney_imagine` with the prompt. To upscale or vary an existing result, inspect `midjourney_list_transform_actions` and use `midjourney_transform` with the returned image ID and chosen action.

Use `midjourney_get_task` to retrieve a submitted task by its task ID. Return the completed image and retain its image ID for follow-up edits.

[Midjourney service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/midjourney-image/SKILL.md)
