# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `whatsable` MCP server pointing at Whatsable's hosted MCP endpoint (`https://api.whatsable.app/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Whatsable account, and there is no API key or client ID to configure.
- Logo: Whatsable's official icon, from Whatsable's `Whatsable/whatsapp-business-agent-skills` repository on GitHub (`.claude-plugin/icon.png`), resized to 256×256.
