# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `binance` MCP server pointing at Binance's hosted Streamable HTTP endpoint for public market data (`https://mcp.binance.com/mcp_server/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- No sign-in, API key, or client ID: the server answers without credentials. Binance's separate OAuth account and trading server (`https://agent.binance.com/mcp/agentic`) is not used.
- Logo: Binance's official mark, from the verified `binance` GitHub organization, resized to 256×256.
