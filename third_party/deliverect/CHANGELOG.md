# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `deliverect` MCP server pointing at Deliverect's hosted Streamable HTTP endpoint (`https://mcp.deliverect.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Deliverect sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Deliverect account.
- Logo: the official logo published in Deliverect's `Deliverect/cursor-plugin` repository on GitHub (`assets/logo.svg`).
