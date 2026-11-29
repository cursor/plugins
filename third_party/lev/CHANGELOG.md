# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `lev` MCP server pointing at Lev's hosted Streamable HTTP endpoint (`https://mcp.lev.com/mcp`).
- Auth is OAuth 2.0 with Lev user login (authorization code + PKCE S256) against Lev's Auth0 authorization server at `auth.lev.com`, using the public OAuth client ID Lev publishes for Cursor (`FPVfGZHwa9wvqhLwmXiaZyJPEjnaVAZB`, scopes `openid` and `email`) — no client secret or API key to configure. The client ID is shipped because Lev's authorization server has Dynamic Client Registration disabled and does not accept Cursor's client ID metadata document. That client accepts the Cursor desktop (`cursor://`) and `https://www.cursor.com/agents/mcp/oauth/callback` redirects, and rejects loopback and Grok Bot callbacks.
- Logo: Lev's official square mark, the SVG published in the `levco/lev-mcp-plugins` repository, rasterized to 256×256.
