# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `easypdf` MCP server pointing at easyPDF's hosted MCP endpoint (`https://www.easypdf.fr/mcp/`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with easyPDF sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own easyPDF account.
- Logo: the official logo published in easyPDF's `Lorenzino69/easypdf-claude-plugin` repository on GitHub (`assets/logo-plate.png`).
