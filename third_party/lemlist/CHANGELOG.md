# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `lemlist` MCP server pointing at lemlist's hosted Streamable HTTP endpoint (`https://app.lemlist.com/mcp`).
- Auth is OAuth 2.0 with lemlist user login (authorization code + PKCE S256, Dynamic Client Registration against lemlist's authorization server at `app.lemlist.com`, scope `full_access`) — no API key or client ID to configure. Registration was verified to accept the `http://localhost:8787/callback` and `https://www.cursor.com/agents/mcp/oauth/callback` redirect URIs; lemlist rejects custom-scheme redirects such as `cursor://anysphere.cursor-mcp/oauth/callback` used by older desktop builds.
- Logo: lemlist's official app mark, the SVG published on app.lemlist.com, rasterized to 256×256.
