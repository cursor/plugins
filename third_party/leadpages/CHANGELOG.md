# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `leadpages` MCP server pointing at Leadpages' hosted MCP endpoint (`https://mcp.leadpages.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Leadpages account, and there is no API key or client ID to configure.
- Logo: Leadpages' official mark, from the `LeadPages` GitHub organization avatar, converted to PNG at 256×256.
