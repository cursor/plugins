# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `enterpret` MCP server pointing at Enterpret's hosted Streamable HTTP endpoint (`https://wisdom-api.enterpret.com/server/mcp`).
- Auth is OAuth 2.1 with Enterpret user login (authorization code + PKCE S256, Dynamic Client Registration against Enterpret's authorization server at `oauth.enterpret.com`, sign-in and organization consent on `dashboard.enterpret.com`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop, localhost, and cloud redirect URIs. Scopes are `mcp:read`, `mcp:write`, and `email`.
- Logo: Enterpret's official square app icon (the 256×256 SVG submitted by Enterpret, matching the icon published on enterpret.com), rasterized to a 256×256 PNG.
