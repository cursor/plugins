# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `phare` MCP server pointing at Phare's hosted MCP endpoint (`https://mcp.phare.io/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration and Phare sign-in, so there is no API key or client ID to configure. Each user signs in with their own Phare account.
- Logo: the official logo published in Phare's `phare/cursor-plugin` repository on GitHub (`assets/logo.svg`).
