# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `sokin` MCP server pointing at Sokin's hosted Streamable HTTP endpoint (`https://mcp.sokin.com/mcp`).
- Auth is OAuth 2.1 (authorization code + PKCE S256, `resource=https://mcp.sokin.com/mcp`, no scopes required) against Sokin's Auth0 authorization server at `auth.sokin.com`, with sign-in through the user's existing Sokin Corporate Portal login. Sokin's authorization server has Dynamic Client Registration disabled and only accepts client ID metadata documents Sokin has registered (Claude, Claude Code, ChatGPT, and Grok at the time of writing); Cursor's client document (`https://cursor.com/oauth/mcp-client.json`) was not yet registered, so the Cursor sign-in cannot complete until Sokin adds it. No API key or client ID to configure.
- Three of the 26 tools move real money (`submit_payment_instruction`, `submit_fx_payment_instruction`, `settle_fx_quote`); each is the second half of a prepare/submit pair, and by default Sokin holds every submitted payment or conversion for approval in the Sokin portal.
- Logo: the submitted asset is Sokin's black wordmark SVG (181×47), too wide for a square tile, so the logo is Sokin's official cheetah app icon (the 256×256 web clip published on sokin.com) instead.
