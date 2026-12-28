# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `officina` MCP server pointing at officina.it's hosted MCP endpoint (`https://mcp.officina.it/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own officina.it account, and there is no API key or client ID to configure.
- Logo: officina.it's official mark, from the `officina-it` GitHub organization avatar, resized to 256×256.
