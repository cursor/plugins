# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `apero` MCP server pointing at Apero's hosted endpoint (`https://api.aperoreserve.com/mcp`), with no API key, client ID, or `placement` configured. Cursor discovers the server's auth when the plugin connects.
- The endpoint, its auth metadata, Dynamic Client Registration, and the tool list could not be probed while this plugin was written, because the authoring environment's network allowlist blocks aperoreserve.com. Apero publishes no MCP documentation yet.
- Logo: Apero's official mark, the favicon SVG published at aperoreserve.com/favicon.svg, rasterized to 256×256.
