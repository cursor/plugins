# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `cointracker` MCP server pointing at CoinTracker's hosted Streamable HTTP endpoint (`https://mcp.cointracker.com/mcp`).
- Auth is OAuth 2.0 with CoinTracker user login (authorization code + PKCE S256, Dynamic Client Registration against CoinTracker's authorization server at `login.cointracker.com`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop, localhost, and cloud redirect URIs. Scopes are `mcp:read` and `mcp:write`.
- Logo: CoinTracker's official app-store icon (white mark on a near-black square), rasterized from the submitted 1024×1024 SVG to 256×256.
