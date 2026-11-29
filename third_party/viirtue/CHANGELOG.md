# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `viirtue` MCP server pointing at Viirtue's hosted Streamable HTTP endpoint (`https://mcp.viirtue.com/mcp`).
- Auth uses OAuth 2.0 with Viirtue sign-in (authorization code + PKCE S256, dynamic client registration against the authorization server at `mcp.viirtue.com`, scope `mcp`) — no API key or client ID to configure. On the sign-in page you paste the token or enrollment code your phone-system provider issued you. Registration accepts localhost and https Cursor callbacks, alone and together, and rejects custom-scheme URIs (`cursor://`), so the server declares `"placement": "server"`.
- Logo: Viirtue's official connector icon, the 512×512 PNG published at mcp.viirtue.com/icon.png, resized to 256×256.
