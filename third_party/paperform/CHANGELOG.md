# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `paperform` MCP server pointing at Paperform's hosted MCP endpoint (`https://api.paperform.app/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration and Paperform sign-in, so there is no API key or client ID to configure. Each user signs in with their own Paperform account.
- Logo: the official logo published in Paperform's `paperform-co/paperform-mcp` repository on GitHub (`assets/logo.png`).
