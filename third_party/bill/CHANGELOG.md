# Changelog

All notable changes to this plugin will be documented here.

## 1.0.1

- Pointed the `bill` MCP server at BILL's production endpoint (`https://gateway.prod.bill.com/ai-mcp-server/v1`) instead of the preprod gateway (`https://gateway.preprod.bill.com/ai-mcp-server/v1`).

## 1.0.0 — initial release

- Added the `bill` MCP server pointing at BILL's hosted endpoint (`https://gateway.preprod.bill.com/ai-mcp-server/v1`).
- Auth uses OAuth with PKCE through BILL sign-in (`auth.cashview.com/oauth`, scopes `openid` and `offline_access`). BILL identifies clients with Client ID Metadata Documents instead of dynamic client registration, so there is no client ID or API key to configure.
- Logo: BILL's "b" mark, the 256×256 apple-touch icon published on bill.com.
