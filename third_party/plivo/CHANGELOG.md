# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `plivo` MCP server pointing at Plivo's hosted Streamable HTTP endpoint (`https://mcp.plivo.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Plivo sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Plivo account.
- Logo: the official logo published in Plivo's `plivo/mcp` repository on GitHub (`plugin/assets/logo.svg`).
