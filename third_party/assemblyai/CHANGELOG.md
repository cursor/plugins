# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `assemblyai` MCP server pointing at AssemblyAI's hosted MCP endpoint (`https://mcp.assemblyai.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with AssemblyAI sign-in (dynamic client registration and PKCE via `auth.assemblyai.com`, scope `aai:api`), so there is no API key or client ID to configure. Each user signs in with their own AssemblyAI account.
- Logo: the official logo published in AssemblyAI's `AssemblyAI/assemblyai-mcp` repository on GitHub (`plugins/assemblyai/assets/logo.png`).
