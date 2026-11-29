# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `laravel-cloud` MCP server pointing at Laravel Cloud's hosted Streamable HTTP endpoint (`https://cloud.laravel.com/mcp`). The server name matches the one in Laravel Cloud's own setup docs.
- Auth uses OAuth 2.0 with Laravel Cloud user login (authorization code + PKCE, dynamic client registration on `cloud.laravel.com`, scope `mcp:use`) — no API key or client ID to configure. Registration accepts the localhost, `127.0.0.1`, `cursor://`, and https Cursor callbacks, and rejects `grokbot://`, so the server declares `"placement": "server"`.
- Laravel Cloud's gateway renames the 401 `WWW-Authenticate` header to `x-amzn-remapped-www-authenticate`, so clients find the authorization server through `/.well-known/oauth-protected-resource/mcp`. The MCP TypeScript SDK client was verified to complete discovery, registration, and the authorization redirect to Laravel Cloud sign-in this way.
- Logo: Laravel Cloud's official mark, the light apple-touch-icon published on laravel.com, at 180×180.
