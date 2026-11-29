# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `leadpages` MCP server pointing at Leadpages' hosted Streamable HTTP endpoint (`https://mcp.leadpages.com/mcp`, the sign-in-required Account MCP).
- Auth is OAuth 2.0 with Leadpages sign-in (authorization code + PKCE S256, Dynamic Client Registration against Leadpages' authorization server at `mcp.leadpages.com`, consent on `leadpages.com`) — no API key or client ID to configure. Registration was verified to accept the Cursor desktop (`cursor://`), localhost, and cloud redirect URIs, alone and combined. Scopes are `leads:read`, `leads:export`, `pages:read`, `pages:write`, `sites:read`, `sites:write`, `blogs:read`, `blogs:write`, `ads:read`, and `ads:write`.
- Logo: Leadpages' official square mark, the 947×947 `leadpages-icon.png` published on leadpages.com, resized to 256×256. The submitted asset was the wide wordmark SVG, which does not fit a square tile.
