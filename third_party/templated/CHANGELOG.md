# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `templated` MCP server pointing at Templated's hosted Streamable HTTP endpoint (`https://mcp.templated.io/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.1 with PKCE and dynamic client registration against Templated's authorization server at `api.templated.io`. Each user signs in with their own Templated account, and there is no API key or client ID to configure.
- Logo: the official logo published in Templated's `templated-io/mcp-server-templated` repository on GitHub (`assets/logo.png`).
