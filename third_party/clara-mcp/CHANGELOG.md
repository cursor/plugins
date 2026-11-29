# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `clara-mcp` MCP server pointing at Clara's hosted Streamable HTTP endpoint for Mexico (`https://mx.clara.team/mcp`).
- Auth is OAuth 2.0 (authorization code + PKCE S256) against Clara's Auth0 authorization server at `mx-login.clara.cc`, with sign-in through the user's existing Clara account. Clara's authorization server has Dynamic Client Registration disabled and only accepts client ID metadata documents it has imported; at the time of writing Cursor's client document (`https://cursor.com/oauth/mcp-client.json`) was not yet imported, so the Cursor sign-in cannot complete until Clara adds it. No API key or client ID to configure.
- Logo: Clara's official monogram (`Clara_Monogram_OnWhite.svg` from Clara's brand assets repository), rasterized to 256×256.
