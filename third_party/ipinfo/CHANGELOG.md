# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `ipinfo` MCP server pointing at IPinfo's hosted Streamable HTTP endpoint (`https://mcp.ipinfo.io/`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through IPinfo sign-in, so there is no API key or client ID to configure. Each user signs in with their own IPinfo account.
- Logo: the official logo published in IPinfo's `ipinfo/mcp` repository on GitHub (`plugins/ipinfo/assets/logo.png`).
