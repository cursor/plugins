# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `roadway` MCP server pointing at Roadway's hosted endpoint (`https://production.api.roadwayai.com/mcp`), with no API key, client ID, or `placement` configured. Cursor discovers the server's auth when the plugin connects.
- The endpoint, its auth metadata, Dynamic Client Registration, client ID metadata document support, scopes, and the tool list could not be probed while this plugin was written, because the authoring environment's network allowlist blocks roadwayai.com. Roadway's public MCP documentation could not be reached either.
- Logo: Roadway's official mark, the `assets/logo.svg` published in Roadway's `RoadwayAI/roadway-integrator` GitHub repository, rasterized to 256×256 with white strokes on a black square.
