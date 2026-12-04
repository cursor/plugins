# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `orion-sleep` MCP server pointing at Orion Sleep's hosted Streamable HTTP endpoint (`https://mcp.orionsleep.com`).
- Auth uses OAuth 2.1 with Orion Sleep user login (authorization code + PKCE S256, dynamic client registration, scope `orion:mcp`) — no API key or client ID to configure.
- Logo: Orion Sleep's official "o" mark, the 256×256 MCP logo published at `https://cdn.orionsleep.com/mcp-logo.png`.
