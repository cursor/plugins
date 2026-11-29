# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `smartlead` MCP server pointing at Smartlead's hosted Streamable HTTP endpoint (`https://mcp.smartlead.ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.1 with Smartlead user login (authorization code + PKCE, dynamic client registration via `server.smartlead.ai`, sign-in at `app.smartlead.ai`) — no API key or client ID to configure. Registration accepts localhost and https Cursor callbacks and rejects custom-scheme URIs (`cursor://`), hence `"placement": "server"`.
- Logo: Smartlead's official megaphone app icon, the 512×512 PWA icon published on app.smartlead.ai, resized to 256×256.
