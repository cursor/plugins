# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `bilance` MCP server pointing at Bilance's hosted MCP endpoint (`https://mcp.bilanceapp.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Bilance account, and there is no API key or client ID to configure.
- Logo: Bilance's official app icon, from Bilance's `bilancetech/bilance-ai-plugins` repository on GitHub (`plugins/bilance/assets/bilance.png`), resized to 256×256.
