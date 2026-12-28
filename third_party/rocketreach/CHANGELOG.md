# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `rocketreach` MCP server pointing at RocketReach's hosted Streamable HTTP endpoint (`https://mcp.rocketreach.co/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with RocketReach sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own RocketReach account.
- Logo: the official logo published in RocketReach's `rocketreach/rocketreach-mcp-plugin` repository on GitHub (`assets/rocketreach-logomark.svg`).
