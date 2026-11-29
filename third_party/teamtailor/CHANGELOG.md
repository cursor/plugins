# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `teamtailor` MCP server pointing at Teamtailor's hosted Streamable HTTP endpoint (`https://mcp.teamtailor.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.0 with Teamtailor user login (authorization code + PKCE, refresh tokens, dynamic client registration at `mcp.teamtailor.com/oauth/register`, sign-in at `app.teamtailor.com`) — no API key or client ID to configure. Registration accepts localhost and https Cursor callbacks and rejects a custom-scheme URI (`cursor://`) on its own, hence `"placement": "server"`.
- Logo: Teamtailor's official favicon, the pink rounded square with the "tt" monogram published on teamtailor-cdn.com, rasterized from SVG to 256×256.
