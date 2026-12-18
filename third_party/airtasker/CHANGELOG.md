# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `airtasker` MCP server pointing at Airtasker's hosted MCP endpoint (`https://mcp.airtasker.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Airtasker sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Airtasker account.
- Logo: the official logo published in Airtasker's `airtasker/airtasker-mcp-server` repository on GitHub (`images/airtasker-icon.svg`).
