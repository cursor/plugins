# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `wego` MCP server pointing at Wego's public, stateless Streamable HTTP endpoint (`https://mcp.wego.com/public-app/v1/mcp`).
- No authentication: the server needs no account, key, or header, and every tool is a read-only search (all 11 tools are annotated `readOnlyHint: true`). It does not book or pay; results link to wego.com.
- Logo: Wego's official green mark, rasterized from the `agents.wego.com` SVG favicon to 256×256.
