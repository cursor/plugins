# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `laravel-cloud` MCP server pointing at Laravel Cloud's hosted Streamable HTTP endpoint (`https://cloud.laravel.com/mcp`). The server name matches the one in Laravel Cloud's own Cursor setup instructions.
- Auth uses OAuth 2.0 with Laravel Cloud user login (authorization code + PKCE S256, Dynamic Client Registration at `https://cloud.laravel.com/oauth/register`, scope `mcp:use`) — no API key or client ID to configure. Registration was verified to accept the `cursor://anysphere.cursor-mcp/oauth/callback` redirect URI.
- Logo: Laravel Cloud's official mark, rendered from the icon published on laravel.com at 256×256.
