# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `funnel` MCP server pointing at Funnel's hosted Streamable HTTP endpoint for the global region (`https://mcp.ai.funnel.io/mcp`).
- Auth uses OAuth 2.0 with Funnel user login (authorization code + PKCE S256) against Funnel's authorization server at `login.funnel.io`. The server does not offer dynamic client registration, so `mcp.json` pins Funnel's published public client ID (`4HiYmsg53mSStXa3UqfStADOhZ1tF6Y0`), the same one Funnel's own Cursor setup snippet uses; the authorization server accepts Cursor's `cursor://anysphere.cursor-mcp/oauth/callback` redirect for that client. No secret or API key to configure.
- Logo: Funnel's official green logomark (`static.funnel.io/design/assets/v3.0.0/images/funnel-branding/logomark/green.svg`), rasterized to a 256×256 PNG.
