# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `improvado` MCP server pointing at Improvado's hosted customer MCP endpoint (`https://report.improvado.io/experimental/agent/api/mcp-customer/v1/invoke`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.0 with Improvado user login (authorization code + PKCE S256, dynamic client registration via `report.improvado.io`, scope `mcp:customer`) — no API key or client ID to configure. Registration accepts the `cursor://`, `https://www.cursor.com`, and loopback Cursor callbacks and rejects the `grokbot://` scheme, hence `"placement": "server"`.
- Logo: Improvado's official "im" app mark on the brand pink, from the `tekliner/improvado-agentic-frameworks-and-skills` repository, resized from 200×200 to 256×256.
