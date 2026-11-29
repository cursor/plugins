# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `parcellab` MCP server pointing at parcelLab's hosted admin Streamable HTTP endpoint (`https://agents.parcellab.com/admin/mcp/`). The trailing slash is required: the server answers `/admin/mcp` with a 307 redirect to `/admin/mcp/`.
- Auth is OAuth 2.1 with parcelLab user login (authorization code + PKCE S256, Dynamic Client Registration against parcelLab's authorization server at `agents.parcellab.com`, including customer SSO) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop, localhost, and cloud redirect URIs.
- Logo: parcelLab's official logo mark (`logo-only.png` from parcelLab's product CDN), padded to a square canvas and resized to 256×256.
