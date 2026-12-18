# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `subbly` MCP server pointing at Subbly's hosted Streamable HTTP endpoint (`https://mcp.subbly.dev/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.1 with PKCE and dynamic client registration through Subbly sign-in. Each user signs in with their own Subbly account, and there is no API key or client ID to configure.
- Logo: the official logo published in Subbly's `subbly/subbly-ai-toolkit` repository on GitHub (`assets/subbly-icon-512.png`).
