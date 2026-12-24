# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `zarla` MCP server pointing at Zarla's hosted Streamable HTTP endpoint (`https://www.zarla.com/api/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.1 with dynamic client registration through Zarla sign-in. Each user signs in with their own Zarla account, and there is no API key or client ID to configure.
- Logo: the official logo published in Zarla's `zarlahq/website-builder-mcp` repository on GitHub (`assets/zarla-mark-512.png`).
