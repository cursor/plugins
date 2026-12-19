# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `smartlead` MCP server pointing at Smartlead's hosted MCP endpoint (`https://mcp.smartlead.ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Smartlead account, and there is no API key or client ID to configure.
- Logo: Smartlead's official mark, the site icon published on smartlead.ai, fetched through Google's favicon service at 256×256.
