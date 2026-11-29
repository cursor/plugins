# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `tldv` MCP server pointing at tl;dv's hosted Streamable HTTP endpoint (`https://mcp.tldv.io/mcp`).
- Auth uses OAuth 2.0 with tl;dv user login (authorization code + PKCE S256, Dynamic Client Registration against tl;dv's Keycloak authorization server at `keycloak.tldv.io`, realm `mcp.tldv.io`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop (`cursor://`), cloud (`https://www.cursor.com`), and localhost redirect URIs. The server requests the `mcp:tools` scope.
- Logo: tl;dv's official app icon (white wordmark on the blue rounded square), the 180×180 apple-touch icon published on tldv.io, resized to 256×256.
