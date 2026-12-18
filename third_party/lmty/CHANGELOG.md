# Changelog

All notable changes to this plugin will be documented here.

## 1.0.1

- Pointed the `lmty` MCP server at LMTY's production endpoint (`https://mcp.lmty.com/mcp`) instead of the development server (`https://mcp.lmty.dev/mcp`).
- Homepage is now https://lmty.com/market-analyst. README links, OAuth metadata, and the authorization server (`https://lmty.com/auth`) use the production URLs.
- Dropped the public Markets tools (`list_markets`, `get_market`, `get_market_analytics`, `get_public_feed`, `get_public_event`) from the README and description, since the production server does not offer them. `get_calendar` and `get_connections` are now listed with the public profile tools.

## 1.0.0 — initial release

- Added the `lmty` MCP server pointing at LMTY's hosted Streamable HTTP endpoint (`https://mcp.lmty.dev/mcp`).
- Public tools (curated Markets, public feed, calendar, connections, and company/product/person profiles) work without signing in. Account tools (your own products, competitors, reports, evidence, mentions, market feed, and customers) use OAuth 2.0 Authorization Code with PKCE (S256) and Dynamic Client Registration against `lmty.dev/auth`, scopes `openid`, `email`, `mcp`, `offline_access`. No API key or client ID to configure.
- Logo: LMTY's official wordmark (`icon.svg`, as published on lmty.dev and advertised by the server's `serverInfo.icons`), rendered at 256×256 on a light background with the same padding as LMTY's `apple-icon.png`.
