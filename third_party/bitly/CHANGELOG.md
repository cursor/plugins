# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `bitly` MCP server pointing at Bitly's hosted Streamable HTTP endpoint (`https://api-ssl.bitly.com/v4/mcp`).
- Auth is OAuth 2.1 with Bitly user login (authorization code + PKCE S256, dynamic client registration at `api-ssl.bitly.com/oauth/register`, sign-in at `bitly.com/oauth/authorize`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop, loopback, and web redirect URIs.
- Logo: Bitly's official orange "b" logomark, rendered at 256×256 from the vector mark published on bitly.com to match the 150×150 icon Bitly submitted.
