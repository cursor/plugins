# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `scalable-capital` MCP server pointing at Scalable Capital's hosted Streamable HTTP endpoint (`https://mcp.scalable.capital/mcp`).
- Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration (`mcp.scalable.capital`) — no API key or client ID to configure. The endpoint, redirect URI policy, and live `tools/list` were not probed directly because the authoring environment's network allowlist blocks `scalable.capital`; `"placement": "server"` is omitted until HTTPS callback acceptance on Scalable's DCR endpoint is verified.
- Logo: Scalable Capital's official mark (200×200 PNG from the verified `@ScalableCapital` GitHub organization).
