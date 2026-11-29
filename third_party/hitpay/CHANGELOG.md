# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `hitpay` MCP server pointing at HitPay's hosted Streamable HTTP endpoint (`https://mcp.hit-pay.com/`, served at the root path), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.0 with HitPay dashboard login (authorization code + PKCE S256, dynamic client registration at `mcp.hit-pay.com/oauth/register`, sign-in and consent at `dashboard.hit-pay.com`) — no API key or client ID to configure. The single scope is `mcp:use`. Registration accepts localhost and https Cursor callbacks and rejects custom-scheme URIs (`cursor://`), hence `"placement": "server"`.
- Logo: HitPay's official circular "H" mark, the SVG favicon published on hitpayapp.com, rasterized to 256×256.
