# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `mlabs` MCP server pointing at mLabs' hosted Streamable HTTP endpoint (`https://mcp.mlabs.io/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.0 with mLabs user login (authorization code + PKCE S256, Dynamic Client Registration against mLabs' authorization server at `mcp.mlabs.io`) — no API key or client ID to configure. Registration accepts the `https://www.cursor.com` and loopback redirects, alone and combined, but rejects custom-scheme URIs such as `cursor://`. Scopes are `read` and `write`.
- Logo: mLabs' official app icon, the 512×512 icon published on the Google Play store, resized to 256×256.
