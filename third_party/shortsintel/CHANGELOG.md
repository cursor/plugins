# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `shortsintel` MCP server pointing at ShortsIntel's hosted Streamable HTTP endpoint (`https://www.shortsintel.com/api/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with ShortsIntel sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own ShortsIntel account.
- Logo: the official logo published in ShortsIntel's `luckson1/shortsintel-plugin` repository on GitHub (`assets/logo.png`).
