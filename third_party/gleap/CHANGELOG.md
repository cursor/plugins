# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `gleap` MCP server pointing at Gleap's hosted Streamable HTTP endpoint (`https://mcp.gleap.ai/mcp`, EU region), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through Gleap sign-in, so there is no API key or client ID to configure. Each user signs in with their own Gleap account.
- Logo: the official logo published in Gleap's `GleapSDK/gleap-cursor-plugin` repository on GitHub (`assets/logo.svg`).
