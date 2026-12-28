# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `pinata` MCP server pointing at Pinata's hosted MCP endpoint (`https://mcp.pinata.cloud`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration and Pinata sign-in, so there is no API key or client ID to configure. Each user signs in with their own Pinata account.
- Logo: the official logo published in Pinata's `PinataCloud/skills` repository on GitHub.
