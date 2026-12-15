# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `jerry-ai` MCP server pointing at Jerry's hosted Streamable HTTP endpoint (`https://mcp.jerry.ai/mcp`, "Jerry Insurance", listed in the MCP Registry as `ai.jerry/insurance`).
- Auth is OAuth 2.1 with Jerry customer sign-in (authorization code + PKCE S256, dynamic client registration against `auth-micro.prod.getjerry.com/customer`) — no API key or client ID to configure. Registration accepts localhost and https Cursor callbacks and rejects custom-scheme URIs (`cursor://`, `grokbot://`), so the server declares `"placement": "server"`.
- The server answers `initialize` and `tools/list` without a token and asks for sign-in on the first tool call; the plugin sends Jerry's documented `X-Jerry-Require-Sign-In: true` header so Cursor starts sign-in when the plugin connects.
- Logo: Jerry's official app icon (the pink arc mark), 256×256.
