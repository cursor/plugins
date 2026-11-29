# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `scalable-capital` MCP server pointing at Scalable Capital's hosted Streamable HTTP endpoint (`https://mcp.scalable.capital/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.0 with Scalable sign-in and 2FA (authorization code + PKCE S256, Dynamic Client Registration against the authorization server at `mcp.scalable.capital`) — no API key or client ID to configure. Registration accepts the loopback redirects (`http://localhost:8787/callback`, `http://127.0.0.1:8787/callback`) and the allowlisted `https://www.cursor.com/agents/mcp/oauth/callback`, rejects custom-scheme URIs (`cursor://`, `grokbot://`), and rejects any single registration that mixes loopback and https redirects. `minClientVersions.cursor` is 3.22.0 because only that client retries registration with the loopback redirect alone.
- Logo: Scalable Capital's official app icon, the 192×192 `android-chrome` touch icon published on assets.scalable.capital, resized to 256×256.
