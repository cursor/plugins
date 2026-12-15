# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `convirza` MCP server pointing at Convirza's hosted MCP endpoint (`https://connect.convirza.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Convirza sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Convirza account.
- Logo: the official logo published in Convirza's `ContactPoint/cursor-plugin` repository on GitHub (`logo.png`).
