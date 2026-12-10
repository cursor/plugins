# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `italic` MCP server pointing at Italic's hosted MCP endpoint (`https://app.italic.com/api/v1/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through Italic sign-in, so there is no API key or client ID to configure. Each user signs in with their own Italic account.
- Logo: the GitHub avatar of Italic's official ShopItalic organization (https://github.com/ShopItalic).
