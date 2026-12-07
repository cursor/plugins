# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `buzzfy` MCP server pointing at Buzzfy's hosted MCP endpoint (`https://mcp.buzzfy.co/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.1 with Buzzfy sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Buzzfy account, then connects Instagram through Instagram's own login.
- Logo: the official logo published in Buzzfy's `Buzzfy/buzzfy` repository on GitHub (`assets/logo.png`).
