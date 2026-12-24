# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `dealmachine` MCP server pointing at DealMachine's hosted Streamable HTTP endpoint (`https://mcp.dealmachine.com`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with DealMachine sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own DealMachine account.
- Logo: the official App Store icon from the DealMachine for Real Estate app by DealMachine Operations, Inc.
