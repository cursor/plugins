# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `glassnode` MCP server pointing at Glassnode's hosted Streamable HTTP endpoint (`https://mcp.glassnode.com/`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- No sign-in, API key, or client ID: the server answers without credentials, with metric history limited to 30 days. An optional Glassnode API key, sent as an `X-Api-Key` header, is not configured.
- Logo: Glassnode's official wordmark, from the `glassnode` GitHub organization.
