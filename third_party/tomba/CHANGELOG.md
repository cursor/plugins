# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `tomba` MCP server pointing at Tomba's hosted Streamable HTTP endpoint (`https://mcp.tomba.io/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through Tomba sign-in. Each user signs in with their own Tomba account, and there is no API key or client ID to configure.
- Logo: the official logo published in Tomba's `tomba-io/tomba-mcp-server` repository on GitHub (`assets/logo.svg`).
