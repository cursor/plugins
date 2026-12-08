# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `canny` MCP server pointing at Canny's hosted Streamable HTTP endpoint (`https://api.canny.io/api/mcp/v1`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Canny sign-in, so there is no API key or client ID to configure. Each user signs in with their own Canny account.
- Logo: the official logo published in Canny's `Canny/canny-mcp` repository on GitHub (`assets/canny-icon.svg`).
