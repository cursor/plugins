# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `reap` MCP server pointing at reap's hosted MCP endpoint (`https://mcp.reap.video/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own reap account, and there is no API key or client ID to configure.
- Logo: reap's official mark, from the `reapai` GitHub organization avatar, resized to 256×256.
