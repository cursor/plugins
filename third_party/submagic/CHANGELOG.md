# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `submagic` MCP server pointing at Submagic's hosted MCP endpoint (`https://api.submagic.co/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through Submagic sign-in. Each user signs in with their own Submagic account, and there is no API key or client ID to configure.
- Logo: the official logo published in Submagic's `Turbo-magic/submagic-claude-plugin` repository on GitHub (`assets/logo.svg`).
