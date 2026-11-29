# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `phillip-securities` MCP server pointing at Phillip Securities' hosted POEMS Streamable HTTP endpoint (`https://ai.poems.com.sg/mcp`).
- Auth uses OAuth 2.0 with POEMS sign-in (authorization code + PKCE S256, dynamic client registration at `ai.poems.com.sg/sso/connect/register`, single scope `portfolio`) — no API key or client ID to configure. Registration accepts localhost and https Cursor callbacks and rejects custom-scheme URIs (`cursor://`, `grokbot://`), so the server declares `"placement": "server"`.
- Logo: the POEMS SG app icon published at `ai.poems.com.sg/mcp/assets/favicon.png`, resized from 240×240 to 256×256.
