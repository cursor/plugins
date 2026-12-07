# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `buildy` MCP server pointing at Buildy's hosted MCP endpoint (`https://www.buildy.ai/api/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Buildy account, and there is no API key or client ID to configure.
- Logo: Buildy's official icon, from Buildy's `buildyai/buildy-claude-plugin` repository on GitHub (`.claude-plugin/icon.png`), resized to 256×256.
