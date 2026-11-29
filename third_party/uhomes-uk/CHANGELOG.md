# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `uhomes-uk` MCP server pointing at uhomes.com's hosted Streamable HTTP endpoint (`https://ai.uhomes.com/api/uhomesai/mcp/v1/a3f8b2c1/claude`).
- No auth — the server searches uhomes.com's public listing catalog and is read-only; booking happens on uhomes.com. A static `X-Cursor-Plugin: uhomes-uk` header is sent so hosts treat the server as anonymous instead of OAuth-gated.
- Logo: the uhomes.com wordmark on its coral background, as published on uhomes.com, resized from 1076×1076 to 256×256.
