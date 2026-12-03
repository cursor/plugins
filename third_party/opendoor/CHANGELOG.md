# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `opendoor` MCP server pointing at Opendoor's hosted Streamable HTTP endpoint (`https://ai.opendoor.com/api/mcp/grok`, server name `ai-concierge-public-tools`).
- No authentication: the server's tools are public and read-only, so the config is the server URL only, with no header, API key, client ID, or `placement`.
- Tools at release: `help`, `property_search_url`, `resolve_address`, `home_value`, `home_sale`, `mortgage_rate`, `mortgage_payment`, `compare_move`, and `compare_selling_options`.
- Logo: Opendoor's official mark, the profile image of Opendoor's official X account (@Opendoor), resized to 256×256.
