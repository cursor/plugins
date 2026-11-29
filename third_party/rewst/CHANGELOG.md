# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `rewst` MCP server pointing at Rewst's hosted Streamable HTTP endpoint (`https://app.rewst.ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.0 with Rewst user login (authorization code + PKCE S256, Dynamic Client Registration against the authorization server at `app.rewst.ai`) — no API key or client ID to configure. Registration accepts the loopback redirects (`http://localhost:8787/callback`, `http://127.0.0.1:8787/callback`) and `https://www.cursor.com/agents/mcp/oauth/callback`, alone or together, and rejects custom-scheme URIs (`cursor://`, `grokbot://`), so the server declares `"placement": "server"`.
- Logo: Rewst's official rooster mark (the "Rewst Bug" favicon published on rewst.io), rasterized from SVG to 256×256. The submitted stacked logo pairs the mark with a black wordmark that does not read on dark tiles.
