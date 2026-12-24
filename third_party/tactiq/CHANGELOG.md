# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `tactiq` MCP server pointing at Tactiq's hosted MCP endpoint (`https://mcp.tactiq.io`, root path), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through Tactiq sign-in. Each user signs in with their own Tactiq account, and there is no API key or client ID to configure.
- Logo: the official logo published in Tactiq's `Tactiq-HQ/cursor-plugin` repository on GitHub (`assets/logo.svg`).
