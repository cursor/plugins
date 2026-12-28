# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `taskade` MCP server pointing at Taskade's hosted MCP endpoint (`https://www.taskade.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through Taskade sign-in. Each user signs in with their own Taskade account, and there is no API key or client ID to configure. The tools work on paid Taskade plans only.
- Logo: the official logo published in Taskade's `taskade/mcp` repository on GitHub (`assets/logo.png`).
