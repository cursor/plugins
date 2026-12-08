# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `planoly` MCP server pointing at Planoly's hosted MCP endpoint (`https://mcp.planoly.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Planoly account, and there is no API key or client ID to configure.
- Logo: Planoly's official mark, the site icon published on planoly.com, fetched through Google's favicon service at 256×256.
