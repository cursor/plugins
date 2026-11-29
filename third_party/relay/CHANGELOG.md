# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `relay` MCP server pointing at Relay's hosted Streamable HTTP endpoint (`https://mcp.relayfi.com/mcp`).
- Auth uses OAuth 2.1 with PKCE (S256) and RFC 8707 audience-bound tokens against Relay's authorization server at `https://app.relayfi.com/oauth`. Relay identifies clients with Client ID Metadata Documents and publishes no dynamic client registration endpoint, so there is no API key or client ID to configure.
- Logo: Relay's official wordmark (the dark variant published on relayfi.com), rendered from SVG and centered on a white 256×256 tile.
