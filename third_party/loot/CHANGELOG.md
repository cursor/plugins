# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `loot` MCP server pointing at Loot's hosted MCP endpoint (`https://mcp.getloot.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Loot account, and there is no API key or client ID to configure.
- Logo: Loot's official mark, from the `Loot-US` GitHub organization avatar, resized to 256×256.
