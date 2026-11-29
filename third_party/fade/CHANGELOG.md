# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `fade` MCP server pointing at Fade's hosted Streamable HTTP endpoint (`https://mcp.tryfade.ai/mcp`).
- Auth uses OAuth 2.0 with a Wix account sign-in (authorization code + PKCE S256, Dynamic Client Registration and Client ID Metadata Documents against the authorization server at `mcp.tryfade.ai`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop, web, and Cloud Agent redirect URIs.
- Logo: Fade's official mark, the 512×512 `logo.png` published in the `wix-incubator/fade` plugin repository, resized to 256×256.
