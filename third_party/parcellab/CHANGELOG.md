# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `parcellab` MCP server pointing at parcelLab's hosted MCP endpoint (`https://agents.parcellab.com/admin/mcp/`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own parcelLab account, and there is no API key or client ID to configure.
- Logo: parcelLab's official mark, from the `parcelLab` GitHub organization avatar, resized to 256×256.
