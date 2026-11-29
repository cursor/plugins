# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `enhancv` MCP server pointing at Enhancv's hosted Streamable HTTP endpoint (`https://api.enhancv.com/mcp`).
- Auth is OAuth 2.1 with Enhancv user login (authorization code + PKCE S256, Dynamic Client Registration against Enhancv's authorization server at `api.enhancv.com`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop, localhost, and cloud redirect URIs. Scopes are `resumes:read` and `resumes:write`.
- Logo: Enhancv's official app icon, the 512×512 PWA icon published on app.enhancv.com, resized to 256×256.
