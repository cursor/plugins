# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `tolstoy` MCP server pointing at Tolstoy's hosted MCP endpoint (`https://apilb.gotolstoy.com/mcp/v1/mcp`).
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their Tolstoy account, and there is no API key or client ID to configure.
- Logo: the official logo published in Tolstoy's `GoTolstoy/mcp` repository on GitHub (`assets/icon.png`).
