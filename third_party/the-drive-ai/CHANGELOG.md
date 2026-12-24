# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `the-drive-ai` MCP server pointing at The Drive AI's hosted Streamable HTTP endpoint (`https://mcp.thedrive.ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through The Drive AI sign-in. Each user signs in with their own account, and there is no API key or client ID to configure.
- Logo: the official logo published in The Drive AI's `thedriveAI/mcp` repository on GitHub (`assets/logo.png`).
