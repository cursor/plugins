# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `process-street` MCP server pointing at Process Street's hosted Streamable HTTP endpoint (`https://mcp.process.st/`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Process Street sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Process Street account.
- Logo: the official logo published in Process Street's `process-street/process-street-mcp` repository on GitHub (`assets/logo.svg`).
