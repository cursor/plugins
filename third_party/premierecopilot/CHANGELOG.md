# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `premierecopilot` MCP server pointing at PremiereCopilot's hosted MCP endpoint (`https://mcp.premierecopilot.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own PremiereCopilot account, and there is no API key or client ID to configure.
- Logo: PremiereCopilot's official mark, from the `premierecopilot` GitHub organization avatar, at its native 256×256.
