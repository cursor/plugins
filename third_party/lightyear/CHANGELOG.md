# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `lightyear` MCP server pointing at Lightyear's hosted Streamable HTTP endpoint at the root of `https://mcp.lightyear.com` (no `/mcp` suffix).
- Auth uses OAuth 2.1 with Lightyear user login (authorization code + PKCE S256, authorization server `api.lightyear.com`, consent on `lightyear.com`). Lightyear has no dynamic client registration and identifies clients by OAuth Client ID Metadata Document; its authorization server accepts Cursor's published client metadata, so there is no API key or client ID to configure.
- Scopes: `account:read`, `investment_plan:read`, `investment_plan:write`, `order_proposal:write`, `price_alert:read`, `price_alert:write`, `watchlist:read`, `watchlist:write`. Orders are only drafted as proposals and must be approved in the Lightyear app.
- Logo: Lightyear's official bolt mark, the 512×512 icon published on lightyear.com, resized to 256×256.
