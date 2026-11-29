# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `360dialog` MCP server pointing at 360dialog's hosted Streamable HTTP endpoint (`https://mcp.360dialog.com/mcp`).
- Auth is OAuth 2.0 (authorization code + PKCE S256, Dynamic Client Registration) against `mcp.360dialog.com`, with per-scope consent on 360dialog's consent page — no API key or client ID to configure. Registration was verified to accept the Cursor redirect URI. Documentation search and skill tools work before sign-in; every account tool answers 401 until the user authorizes.
- Logo: 360dialog's official "360D" mark, the 256×256 icon the MCP server publishes in its `serverInfo.icons`.
