# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `clutch` MCP server pointing at Clutch's hosted Streamable HTTP endpoint (`https://bot.clutch.co/mcp`).
- No auth for the four read-only tools (provider lookup, reviews, recommendations, service packages). `send_message_to_provider` answers with a `401` and OAuth protected-resource metadata pointing at `account.clutch.co`, so it needs a Clutch login.
- Logo: Clutch's official "C" mark, rasterized from the SVG favicon served by bot.clutch.co at 256×256.
