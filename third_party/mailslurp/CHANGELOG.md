# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `mailslurp` MCP server pointing at MailSlurp's hosted MCP endpoint (`https://api.mailslurp.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration and MailSlurp sign-in, so there is no API key or client ID to configure. Each user signs in with their own MailSlurp account.
- Logo: the official logo published in MailSlurp's `mailslurp/mailslurp-cursor-plugin` repository on GitHub (`assets/icon.png`).
