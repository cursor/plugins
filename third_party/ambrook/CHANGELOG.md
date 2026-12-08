# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `ambrook` MCP server pointing at Ambrook's hosted MCP endpoint (`https://api.ambrook.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Ambrook sign-in, dynamic client registration, and the read-only `external_mcp:read` scope, so there is no API key or client ID to configure. Each user signs in with their own Ambrook account.
- Logo: the official logo published in Ambrook's `ambrook/ambrook-plugin` repository on GitHub (`cursor-plugin/assets/ambrook-icon.png`).
