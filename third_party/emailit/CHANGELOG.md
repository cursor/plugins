# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `emailit` MCP server pointing at Emailit's hosted Streamable HTTP endpoint (`https://api.emailit.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Emailit sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Emailit account.
- Logo: the official logo published in Emailit's `emailit/plugins` repository on GitHub (`assets/logo.png`).
