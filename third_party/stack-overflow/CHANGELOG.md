# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `stack-overflow` MCP server pointing at Stack Overflow's hosted MCP endpoint (`https://mcp.stackinternal.com`, root path), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path. The server offers two read-only tools, `search_nodes` and `get_node`.
- Auth uses OAuth 2.1 with PKCE and dynamic client registration through Stack Overflow sign-in. Each user signs in with their own account, and there is no API key or client ID to configure.
- Logo: the official logo published in Stack Overflow's `StackExchange/stack-internal-plugin` repository on GitHub (`assets/stack-internal-logo.png`).
