# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `runneth` MCP server pointing at Runneth's hosted Streamable HTTP endpoint (`https://mcp.runneth.com`, served at the root path), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth is OAuth 2.1 with Motion/Runneth user login (authorization code + PKCE S256, Dynamic Client Registration against Motion's authorization server at `projects.motionapp.com/api/auth`) — no API key or client ID to configure. Registration accepts localhost and https Cursor callbacks and rejects custom-scheme URIs (`cursor://`, `grokbot://`), so the server declares `"placement": "server"`. Scopes are `openid`, `profile`, `email`, `offline_access`, `runneth:mcp`, `runneth:work`, and `runneth:write`.
- Logo: Runneth's official "r" mark (the same artwork as the favicon on runneth.com), rasterized from the submitted SVG to 256×256.
