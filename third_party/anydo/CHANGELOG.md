# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `anydo` MCP server pointing at Any.do's hosted MCP endpoint (`https://mcp.any.do/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Any.do account, and there is no API key or client ID to configure.
- Logo: Any.do's official app icon, from Any.do's `anydo/anydo-antigravity-plugin` repository on GitHub (`assets/anydo-logo.png`), resized to 256×256.
