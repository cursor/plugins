# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `formaloo` MCP server pointing at Formaloo's hosted Streamable HTTP endpoint (`https://mcp.formaloo.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through Formaloo sign-in, so there is no API key or client ID to configure. Each user signs in with their own Formaloo account.
- Logo: the official logo published in Formaloo's `formaloo/formaloo-cursor-plugin` repository on GitHub (`assets/logo.svg`).
