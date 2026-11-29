# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `reportei` MCP server pointing at Reportei's hosted Streamable HTTP endpoint (`https://app.reportei.com/mcp`).
- Auth is OAuth 2.1 with Reportei user login (authorization code + PKCE S256, Dynamic Client Registration against Reportei's own authorization server at `app.reportei.com`, scope `mcp:tools`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop, localhost, and cursor.com redirect URIs.
- Logo: Reportei's official mark, the 256×256 `android-chrome` icon published on app.reportei.com.
