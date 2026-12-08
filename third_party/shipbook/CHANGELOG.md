# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `shipbook` MCP server pointing at Shipbook's hosted Streamable HTTP endpoint (`https://api.shipbook.io/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Shipbook sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Shipbook account.
- Logo: the official logo published in Shipbook's `ShipBook/shipbook-mcp` repository on GitHub (`assets/logo.png`).
