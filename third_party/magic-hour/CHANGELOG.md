# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `magic-hour` MCP server pointing at Magic Hour's hosted MCP endpoint (`https://mcp.magichour.ai/`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration and Magic Hour sign-in, so there is no API key or client ID to configure. Each user signs in with their own Magic Hour account.
- Logo: the official logo published in Magic Hour's `magichourhq/magic-hour-grok-plugin` repository on GitHub (`assets/logo.png`).
