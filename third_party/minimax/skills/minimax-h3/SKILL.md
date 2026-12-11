---
name: minimax-h3
description: Generate MiniMax H3 video from a text prompt or reference images and retrieve the finished video in Grok Build.
---

# MiniMax

Use the plugin’s `minimax` MCP at `https://minimax.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → MiniMax → Configure**.

Use `minimax_list_models` to check supported inputs. Call `minimax_generate_video_from_text` for a text-only scene. For reference images, call `minimax_generate_video_from_images` with `image_urls` and the prompt; a single image supplies the first frame.

Keep the returned task ID and check it with `minimax_get_task`. When finished, share the video link or the reported error.

[MiniMax service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/minimax-video/SKILL.md)
