# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `axiom` MCP server pointing at Axiom's hosted MCP endpoint (`https://mcp.axiom.co/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Axiom sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Axiom account.
- Logo: the official logo published in Axiom's `axiomhq/skills` repository on GitHub (`assets/axiom.png`).
