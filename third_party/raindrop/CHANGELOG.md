# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `raindrop` MCP server pointing at Raindrop.io's hosted Streamable HTTP endpoint (`https://api.raindrop.io/rest/v2/ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Raindrop.io sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Raindrop.io account.
- Logo: the official logo published in Raindrop.io's `raindropio/skills` repository on GitHub (`assets/icon.png`).
