# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `wingify` MCP server pointing at Wingify's hosted Streamable HTTP endpoint for Global-region accounts (`https://mcp.wingify.ai/mcp`). Wingify also runs `https://mcp-eu.wingify.ai/mcp` (Europe) and `https://mcp-as.wingify.ai/mcp` (Asia) for accounts hosted in those regions; those are not wired into this plugin.
- Auth is OAuth 2.0 with Wingify sign-in (authorization code + PKCE S256, Dynamic Client Registration against Wingify's authorization server at `app.wingify.com`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop, localhost, and cloud redirect URIs, alone and combined. Scopes are `admin`, `publish`, `design`, and `browse`, chosen as the permission level on Wingify's authorization screen.
- Logo: Wingify's official kea-bird favicon, the SVG published on wingify.com, rasterized to 256×256.
