# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `shopback` MCP server pointing at ShopBack's hosted Streamable HTTP endpoint (`https://connect.shopback.com/shopping-agent/mcp`).
- Auth uses OAuth 2.0 with ShopBack member login (authorization code + PKCE S256, authorization server at `connect.shopback.com`, scopes `openid`, `offline_access`, `offers:read`, `trips:create`, `promos:claim`, `images:write`) — no API key to configure. ShopBack's authorization server does not offer Dynamic Client Registration, so the plugin ships ShopBack's pre-registered public OAuth client ID (`auth.CLIENT_ID`) and runs the OAuth flow server-side (`"placement": "server"`).
- Logo: ShopBack's official "SB" mark, the SVG published on static-common.shopback.com, rasterized to 256×256.
