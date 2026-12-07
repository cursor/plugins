# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `sndwich` MCP server pointing at Sndwich's hosted Streamable HTTP endpoint (`https://sndwich.app/api/mcp`), with `"placement": "server"`.
- Auth uses OAuth 2.1 with Sndwich user login (PKCE S256, dynamic client registration at `https://sndwich.app/api/oauth/register`) — no API key or client ID to configure. Registration accepts https, loopback http on any port, and app-scheme (`cursor://`) redirect URIs.
- Logo: Sndwich's official mark, 256×256.
