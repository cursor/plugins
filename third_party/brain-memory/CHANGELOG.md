# Changelog

All notable changes to this plugin will be documented here.

## 1.0.1 (hosted placement)

- Declares `"placement": "server"` on the MCP server so Grok Bot (desktop and mobile) dials it through the hosted MCP path. Without it, Grok Bot may not show a sign-in card.

## 1.0.0 (initial release)

- Added the `brain-memory` MCP server pointing at Brain Memory's hosted endpoint (`https://mcp.brainmemory.ai/mcp`).
- Auth uses OAuth with Brain Memory sign-in and dynamic client registration. No API key or client ID to configure.
- Logo: the Brain Memory logo from the vendor's plugin submission.
