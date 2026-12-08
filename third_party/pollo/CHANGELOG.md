# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `pollo` MCP server pointing at Pollo AI's hosted Streamable HTTP endpoint (`https://mcp.pollo.ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Pollo AI sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Pollo AI account.
- Logo: the official logo published in Pollo AI's `polloaiofficial/cursor-plugin` repository on GitHub (`assets/logo.png`).
