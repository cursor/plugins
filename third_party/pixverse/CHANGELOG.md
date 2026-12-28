# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `pixverse` MCP server pointing at PixVerse's hosted MCP endpoint (`https://mcp.pixverse.ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration and PixVerse sign-in, so there is no API key or client ID to configure. Each user signs in with their own PixVerse account.
- Logo: the official logo published in PixVerse's `PixVerseAI/agent-plugin` repository on GitHub (`assets/logo.png`).
