# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `keboola` MCP server pointing at Keboola's hosted Streamable HTTP router endpoint (`https://mcp-router.keboola.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through Keboola sign-in, so there is no API key or client ID to configure. Each user signs in with their own Keboola account.
- Logo: the official logo published in Keboola's `keboola/mcp-server` repository on GitHub.
