# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `zendesk` MCP server pointing at Zendesk's hosted Streamable HTTP endpoint (`https://mcp.zendesk.com/integrations/mcp`).
- Auth uses OAuth 2.1 with Zendesk agent sign-in (authorization code + PKCE S256, authorization server at `mcp.zendesk.com/integrations/mcp/oauth`, scopes `read` and `write`). Zendesk does not offer Dynamic Client Registration, so the client has to be pre-registered with Zendesk; the OAuth flow runs server-side (`"placement": "server"`).
- Requires enrollment in the Zendesk Bridge Open EAP (Admin Center → AI → External AI).
- Logo: Zendesk's mark, the favicon published on zendesk.com, at 152×152.
