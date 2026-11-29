# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `hyper3d-by-deemos` MCP server pointing at Hyper3D's hosted Streamable HTTP endpoint (`https://api.hyper3d.com/api/mcp`).
- Auth is OAuth 2.1 with Hyper3D account login (authorization code + PKCE S256, Dynamic Client Registration against Hyper3D's authorization server at `api.hyper3d.com/api/grant/oauth`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop, localhost, and cloud redirect URIs; the server also supports Client ID Metadata Documents. Scopes requested by the server are `rodin:generate` and `rodin:read`.
- Logo: Hyper3D's official Rodin mark, the 874×874 PNG published at storage.deemos.dev, resized to 256×256.
