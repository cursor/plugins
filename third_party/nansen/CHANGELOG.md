# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `nansen` MCP server pointing at Nansen's hosted, OAuth-protected connector endpoint (`https://mcp.nansen.ai/ra/connector-curated/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.1 with Nansen sign-in (authorization code + PKCE S256, single scope `nansen:read`) against `idp.nansen.ai`. Nansen identifies clients with Client ID Metadata Documents instead of dynamic client registration, so there is no API key or client ID to configure. Nansen's token endpoint accepts Cursor's hosted callback (`https://www.cursor.com/agents/mcp/oauth/callback`) and rejects the custom-scheme (`cursor://`) and loopback callbacks, hence the server placement.
- Tools are read-only onchain analytics; data calls spend the signed-in account's Nansen API credits.
- Logo: Nansen's official orbit mark, the 180×180 apple-touch-icon published on nansen.ai, resized to 256×256.
