# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `acquisity` MCP server pointing at Acquisity's hosted MCP endpoint (`https://api.acquisity.ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Acquisity account, and there is no API key or client ID to configure.
- Logo: Acquisity's official mark, from the `Acquisity` GitHub organization avatar, at its native 196×196.
