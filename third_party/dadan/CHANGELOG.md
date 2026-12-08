# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `dadan` MCP server pointing at Dadan's hosted Streamable HTTP endpoint (`https://mcp.dadan.io/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.1 with Dadan sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Dadan account.
- Logo: the official logo published in Dadan's `dadan-hq/dadan-mcp` repository on GitHub (`logo.png`).
