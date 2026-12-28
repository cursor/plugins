# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `ploid` MCP server pointing at Ploid's hosted Streamable HTTP endpoint (`https://api.ploid.com/mcp`).
- Auth uses OAuth 2.1 with Ploid sign-in (authorization code + PKCE S256, dynamic client registration via `api.ploid.com`, scopes `agent:chat`, `people:enrich`, `people:search`, `account:read`) — no API key or client ID to configure. Registration accepts loopback and https Cursor callbacks, and rejects custom-scheme URIs (`cursor://`, `grokbot://`), so the server declares `"placement": "server"`.
- Logo: Ploid's official chevron mark, the PNG published at ploid.com/landing/ploid-mark.png, at its native 128×128.
