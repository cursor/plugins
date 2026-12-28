# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `facturadirecta` MCP server pointing at FacturaDirecta's hosted MCP endpoint (`https://mcp.facturadirecta.com`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with FacturaDirecta sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own FacturaDirecta account and picks the companies and permissions the agent gets.
- Logo: the official logo published in FacturaDirecta's `facturadirecta/facturadirecta-plugin` repository on GitHub (`assets/logo.svg`).
