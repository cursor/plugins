# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `lawstronaut` MCP server pointing at Lawstronaut's hosted Streamable HTTP endpoint (`https://mcp.lawstronaut.com`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.0 with PKCE (`S256`), dynamic client registration (`https://mcp.lawstronaut.com/oauth/register`), and the read-only `mcp:tools:read` scope through Lawstronaut sign-in, so there is no API key or client ID to configure.
- Logo: Lawstronaut's official satellite mark SVG from lawstronaut.com on the `#292929` square background used in `Lawstronaut-FZCO/lawstronaut-mcp` (`assets/lawstronaut-icon.png`).
