# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `insertchat` MCP server pointing at InsertChat's hosted Streamable HTTP endpoint (`https://api.insertchat.com/v2/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through InsertChat sign-in, so there is no API key or client ID to configure. Each user signs in with their own InsertChat account.
- Logo: the official logo published in InsertChat's `MindCraftersGroup/claude-plugin` repository on GitHub (`assets/logo.png`).
