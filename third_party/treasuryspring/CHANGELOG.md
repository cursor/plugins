# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `treasuryspring` MCP server pointing at TreasurySpring's hosted Streamable HTTP endpoint (`https://api.treasuryspring.com/api/v1/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.0 with TreasurySpring portal login (authorization code + PKCE S256, Dynamic Client Registration at `api.treasuryspring.com/api/v1/mcp/register`, sign-in delegated to TreasurySpring's Auth0 tenant) — no API key or client ID to configure. Registration accepts localhost and https Cursor callbacks and rejects custom-scheme URIs (`cursor://`), so the server declares `"placement": "server"`. Scopes are `openid`, `profile`, `email`, and `offline_access`.
- The server is read-only: it exposes portfolio data (entities, holdings, historical holdings, available fixed-term funds) and has no tools that place subscriptions, move cash, or change settings.
- Logo: TreasurySpring's official webclip icon, the 512×512 PNG published on treasuryspring.com, resized to 256×256.
