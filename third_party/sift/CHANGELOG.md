# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `sift-agent-commerce` MCP server pointing at Sift's hosted Streamable HTTP endpoint (`https://sift-mobile.com/api/agent/mcp`), with no API key, client ID, or `placement` configured. Cursor discovers the server's auth when the plugin connects.
- The endpoint, its auth metadata (`WWW-Authenticate`, `/.well-known/oauth-protected-resource`, `/.well-known/oauth-authorization-server`), Dynamic Client Registration, Client ID Metadata Document support, and the tool schemas could not be probed while this plugin was written, because the authoring environment's network allowlist blocks sift-mobile.com and mocom.fr. No public Sift MCP documentation was found.
- Documented the known tools (`search_offers`, `get_offer`, `quote_cart`, `place_order`, `get_order_status`) and flagged that `place_order` makes real purchases.
- Logo: Sift's official mark, the favicon served by sift-mobile.com at 256×256, retrieved through Google's favicon cache.
