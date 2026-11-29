# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `assemblyai` MCP server pointing at AssemblyAI's hosted Streamable HTTP endpoint (`https://mcp.assemblyai.com/mcp`).
- Auth is OAuth 2.1 with AssemblyAI account login (authorization code + PKCE S256, Dynamic Client Registration against AssemblyAI's authorization server at `auth.assemblyai.com`, sign-in and consent on `www.assemblyai.com/dashboard`, scopes `aai:api` and `offline_access`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop, localhost, and cursor.com redirect URIs.
- Logo: AssemblyAI's official "A" mark, the avatar of the `AssemblyAI` GitHub organization, resized to 256×256.
