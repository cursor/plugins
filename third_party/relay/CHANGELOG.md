# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `relay` MCP server pointing at Relay's official hosted Streamable HTTP endpoint (`https://mcp.relayfi.com/mcp`) with `"placement": "server"`.
- Auth uses OAuth 2.1 with PKCE (`S256`) and Client ID Metadata Documents against `https://app.relayfi.com/oauth` (no Dynamic Client Registration, API key, or client ID to configure). `"placement": "server"` is set because Relay's CloudFront WAF blocks loopback callbacks (`403`) while `app.relayfi.com/oauth/auth` accepts Cursor's hosted `https://www.cursor.com/agents/mcp/oauth/callback` redirect.
- Logo: Relay Financial's official 400×400 mark from the verified `relayfinancial` GitHub organization (`https://github.com/relayfinancial`).
