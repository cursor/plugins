# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `upload-post` MCP server pointing at Upload-Post's hosted Streamable HTTP endpoint (`https://mcp.upload-post.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Upload-Post user login (PKCE, dynamic client registration at `https://mcp.upload-post.com/register`) — no API key or client ID to configure. Registration accepts the Cursor redirect URI (`cursor://anysphere.cursor-mcp/oauth/callback`).
- Logo: Upload-Post's official mark, on a 192×192 tile.
