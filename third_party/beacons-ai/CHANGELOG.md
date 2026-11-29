# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `beacons-ai` MCP server pointing at Beacons' hosted Streamable HTTP endpoint for the Creator MCP (`https://beacons.ai/api/v001/creator/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.0 with Beacons user login (authorization code + PKCE S256, dynamic client registration via `beacons.ai/api/v001/oauth/register`, scope `mcp:read`) — no API key or client ID to configure. Registration accepts the Cursor cloud (`https://www.cursor.com/...` and `https://cursor.com/...`) and loopback (`localhost`, `127.0.0.1`) callbacks and rejects custom-scheme URIs (`cursor://`), so the server declares `"placement": "server"`.
- Logo: Beacons' official circled mark (`beacons-logo-circled.png` from cdn.beacons.ai), 256×256, re-encoded as RGBA.
