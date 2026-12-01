# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `rho` MCP server pointing at Rho's hosted Streamable HTTP endpoint (`https://rhoapi.rho.co/mcp/v1`).
- Auth uses a Rho API Access Token supplied by the user as an `Authorization: Bearer` header (`${RHO_API_TOKEN}`), the connection Rho documents for Cursor. Rho's authorization server (`auth.rho.co`) has Dynamic Client Registration turned off and Rho offers OAuth only through Claude's connector directory, so the plugin does not use OAuth.
- Logo: Rho's official wordmark, the `rho-logo.svg` published on docs.rho.co, centered on a padded white tile.
