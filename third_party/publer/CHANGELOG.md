# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `publer` MCP server pointing at Publer's hosted Streamable HTTP endpoint (`https://mcp.publer.com`, root path), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.0 with Publer sign-in (authorization code + PKCE S256, Dynamic Client Registration against Publer's authorization server at `app.publer.com`) — no API key or client ID to configure. Registration accepts the loopback redirects and `https://www.cursor.com/agents/mcp/oauth/callback`, alone or together, and rejects custom-scheme URIs (`cursor://`, `grokbot://`), which is why the server declares `"placement": "server"`.
- Logo: Publer's official app icon, the 512×512 `android-chrome` favicon published on cdn.publer.com, resized to 256×256.
