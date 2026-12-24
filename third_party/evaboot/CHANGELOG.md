# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `evaboot` MCP server pointing at Evaboot's hosted Streamable HTTP endpoint (`https://mcp.evaboot.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Evaboot sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Evaboot account.
- Logo: the official logo published in Evaboot's `evaboot-labs/evaboot-plugin` repository on GitHub (`assets/logo.svg`).
