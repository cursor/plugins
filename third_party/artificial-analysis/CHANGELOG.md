# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `artificial-analysis` MCP server pointing at Artificial Analysis's hosted MCP endpoint (`https://mcp.artificialanalysis.ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Artificial Analysis sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in and picks the organization whose API quota the calls use.
- Logo: the official logo published in Artificial Analysis's `ArtificialAnalysis/artificial-analysis-plugin` repository on GitHub (`assets/logo.svg`).
