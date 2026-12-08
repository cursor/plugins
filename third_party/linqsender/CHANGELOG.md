# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `linqsender` MCP server pointing at LinqSender's hosted MCP endpoint (`https://mcp.linqsender.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration and LinqSender sign-in, so there is no API key or client ID to configure. Each user signs in with their own LinqSender account.
- Logo: the official logo published in LinqSender's `linqsender/linqsender-plugin` repository on GitHub (`assets/logo.png`).
