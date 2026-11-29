# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `levels` MCP server pointing at Levels' hosted Streamable HTTP endpoint (`https://app.levels.com/mcp`).
- Auth uses OAuth 2.0 with Levels sign-in (authorization code + PKCE S256, Dynamic Client Registration against the authorization server at `app.levels.com`, scopes `levels` and `offline_access`) — no API key or client ID to configure. Registration was verified to accept every Cursor redirect set, including `cursor://`, the `www.cursor.com` https callback, and loopback, alone and combined; the server also supports Client ID Metadata Documents.
- Logo: Levels' official "L" icon, the 1024×1024 `levels-icon.svg` published on levels.com, rasterized to 256×256.
