# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `grain` MCP server pointing at Grain's hosted MCP endpoint (`https://api.grain.com/_/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through Grain sign-in, so there is no API key or client ID to configure. Each user signs in with their own Grain account.
- Logo: the official logo published in Grain's `grain-team/grain-meeting-memory-plugin` repository on GitHub (`assets/logo.svg`).
