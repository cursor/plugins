# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `slack` MCP server pointing at Slack's official hosted MCP server (`https://mcp.slack.com/mcp`), which speaks Streamable HTTP and authenticates with Slack user-token OAuth behind a workspace admin approval flow.
- Slack does not support Dynamic Client Registration, so the plugin declares `CLIENT_ID` and `CLIENT_SECRET` variables and forwards them through MCP auth, mirroring the Zoom plugin's manual-registration setup.
- Logo: Slack brand mark on a white tile (Slack purple `#4A154B`).
