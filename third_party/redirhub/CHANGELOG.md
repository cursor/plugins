# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `redirhub` MCP server pointing at RedirHub's hosted Streamable HTTP endpoint (`https://mcp.redirhub.com`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with RedirHub sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own RedirHub account.
- Logo: the official logo published in RedirHub's `redirhub/mcp-server` repository on GitHub (`assets/logo.svg`).
