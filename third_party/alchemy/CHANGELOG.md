# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `alchemy` MCP server pointing at Alchemy's hosted MCP endpoint (`https://mcp.alchemy.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.1 with Alchemy sign-in (PKCE and dynamic client registration), so there is no API key or client ID to configure. Each user signs in with their own Alchemy account.
- Logo: the official logo published in Alchemy's `alchemyplatform/alchemy-agent-plugins` repository on GitHub (`plugins/alchemy-cursor/assets/logo.png`).
