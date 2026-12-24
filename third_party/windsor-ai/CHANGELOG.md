# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `windsor-ai` MCP server pointing at Windsor.ai's hosted Streamable HTTP endpoint (`https://mcp.windsor.ai`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.0 with dynamic client registration through Windsor.ai sign-in. Each user signs in with their own Windsor.ai account, and there is no API key or client ID to configure.
- Logo: the official logo published in Windsor.ai's `windsor-ai/windsor-ai-cursor-plugin` repository on GitHub (`assets/logo.svg`).
