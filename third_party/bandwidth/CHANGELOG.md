# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `bandwidth` MCP server pointing at the Bandwidth Agent Builder hosted Streamable HTTP endpoint (`https://agents.labs.bandwidth.com/api/v1/mcp/`). The trailing slash is part of the OAuth resource identifier the server advertises, so it is kept.
- Auth is OAuth 2.1 with Labs sign-in (authorization code + PKCE S256, scope `voai`) against Bandwidth's Labs Auth server at `auth.labs.bandwidth.com`. Labs Auth identifies clients with Client ID Metadata Documents instead of dynamic client registration, so there is no client ID, secret, or API key to configure. The authorize endpoint was verified to accept the Cursor localhost and cloud redirect URIs under Cursor's published client metadata.
- Logo: Bandwidth's official favicon mark, the 250×250 PNG published on bandwidth.com, resized to 256×256.
