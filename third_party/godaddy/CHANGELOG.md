# Changelog

All notable changes to this plugin will be documented here.

## [GoDaddy MCP 7.0.2](https://developer.godaddy.com/en/docs/api-users/changelog/godaddy-mcp-7-0-2) — OAuth and 61 new tools

- Switched the plugin to `https://mcp.godaddy.com` for both public and protected tools.
- GoDaddy MCP expanded from 2 to 63 tools. You can now look up domains you own, browse the GoDaddy product catalog, set up Business Email mailboxes, manage store products and inventory, and review customer orders. Guest carts and checkout depend on client support.
- Domain search remains public. Protected tools require GoDaddy OAuth. Cursor prompts you to sign in when it connects.

## 1.0.0 — initial release

- Added the `godaddy` MCP server pointing at `https://api.godaddy.com/v1/domains/mcp`.
- No auth — the server serves public data only.
- Logo: GoDaddy's official mark, from the `godaddy` GitHub organization.
