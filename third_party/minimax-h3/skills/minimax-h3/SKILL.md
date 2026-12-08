---
name: minimax-h3
description: Use MiniMax H3 through the Ace Data Cloud MCP server in Grok Build. Use for MiniMax H3 video work or an existing task query.
---

# MiniMax H3 in Grok Build

This skill adapts the [existing Ace Data Cloud skill](https://github.com/AceDataCloud/Skills/tree/main/skills/minimax-video). The live MCP schema is the source of truth for arguments and models.

1. Check [current price, balance, and service access](https://platform.acedata.cloud/models) before a paid call.
2. Submit with `minimax_generate_video` once. Save the returned `task_id` and use `minimax_get_task` with that same ID until terminal. Pending is not a completed video; open the returned result URL on success. Never regenerate merely to poll.
3. Return the result, task ID if present, and any service error. Keep the API token out of chat and files.

Configure `ACEDATACLOUD_API_TOKEN` in **Customize → Plugins → MiniMax H3 → Configure**. See the [first-run guide](../../README.md).

See the [canonical MiniMax H3 service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/minimax-video/SKILL.md) for service operations and parameters. Use the MCP tools configured by this plugin for the request.
