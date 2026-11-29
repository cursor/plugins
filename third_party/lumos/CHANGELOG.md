# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `lumos` MCP server pointing at the Lumos Admin MCP server's hosted Streamable HTTP endpoint (`https://api.lumos.com/mcp/admin`). Without a `?toolsets=` query parameter the server loads Lumos's read-only `core` toolset; add `?toolsets=task-center,knowledge-hub,appstore` (or `?toolsets=all`) to the URL to load write tools.
- Auth is OAuth 2.1 with Lumos user login (authorization code + PKCE S256, Dynamic Client Registration against Lumos's authorization server at `b.app.lumosidentity.com`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop, localhost, and cloud redirect URIs. Scopes are per-toolset `lumos:admin:<toolset>:read` / `:write`.
- Logo: the gradient "L" mark from Lumos's official logo SVG on lumos.com, cropped from the wordmark and rasterized to 256×256.
