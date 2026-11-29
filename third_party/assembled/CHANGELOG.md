# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `assembled` MCP server pointing at Assembled's hosted Streamable HTTP endpoint (`https://data.mcp.assembledhq.com/mcp`).
- Auth is OAuth 2.0 with Assembled user login (authorization code + PKCE S256, Dynamic Client Registration and Client ID Metadata Documents on `data.mcp.assembledhq.com`, sign-in on `app.assembledhq.com`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop, web, and Cloud Agents redirect URIs.
- Logo: Assembled's official square app icon, the 256×256 `apple-touch-icon` published on assembled.com.
