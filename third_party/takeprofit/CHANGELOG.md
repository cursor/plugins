# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `takeprofit` MCP server pointing at TakeProfit's hosted MCP endpoint (`https://mcp.takeprofit.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own TakeProfit account, and there is no API key or client ID to configure.
- Logo: the Charting.com crosshair mark, from the `chartingcom` GitHub organization avatar, resized to 256×256. takeprofit.com serves the same mark as its site icon.
