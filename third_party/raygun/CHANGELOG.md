# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `raygun` MCP server pointing at Raygun's hosted MCP endpoint (`https://api.raygun.com/v3/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Raygun account, and there is no API key or client ID to configure.
- Logo: Raygun's official ray gun mark, the site icon published on raygun.com, fetched through Google's favicon service at 256×256.
