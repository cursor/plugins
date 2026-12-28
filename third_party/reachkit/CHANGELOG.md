# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `reachkit` MCP server pointing at Reachkit's hosted MCP endpoint (`https://reachkit.ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Reachkit account, and there is no API key or client ID to configure.
- Logo: Reachkit's official mark, from the `reachkitai` GitHub organization avatar, resized to 256×256.
