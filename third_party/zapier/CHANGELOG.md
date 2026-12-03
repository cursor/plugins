# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `zapier` MCP server pointing at Zapier MCP's hosted Streamable HTTP endpoint (`https://mcp.zapier.com/api/v1/connect`).
- Auth uses OAuth 2.0 with Zapier sign-in (authorization code + PKCE S256, Dynamic Client Registration against `https://mcp.zapier.com`), so there is no API key or client ID to configure.
- Logo: Zapier's official app icon, resized to 256×256.
