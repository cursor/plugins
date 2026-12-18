# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `jepto` MCP server pointing at Jepto's hosted Streamable HTTP endpoint (`https://mcp.jepto.com`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through Jepto sign-in, so there is no API key or client ID to configure. Each user signs in with their own Jepto account.
- Logo: the official logo published in Jepto's `jepto/mcp` repository on GitHub (`logo.png`).
