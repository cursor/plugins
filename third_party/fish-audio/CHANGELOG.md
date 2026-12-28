# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `fish-audio` MCP server pointing at Fish Audio's hosted Streamable HTTP endpoint (`https://api.fish.audio/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through Fish Audio sign-in, so there is no API key or client ID to configure. Each user signs in with their own Fish Audio account.
- Logo: the official logo published in Fish Audio's `fishaudio/fish-audio-plugin` repository on GitHub (`plugins/fish-audio/assets/logo.png`).
