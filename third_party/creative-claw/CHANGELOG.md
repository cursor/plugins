# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `creative-claw` MCP server pointing at Creative Claw's hosted MCP endpoint (`https://app.creativeclaw.co/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Creative Claw sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Creative Claw account.
- Logo: the official logo published in Creative Claw's `CreativeClawCo/creative-claw-marketplace` repository on GitHub.
