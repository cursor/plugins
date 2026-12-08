# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `signal-house` MCP server pointing at Signal House's hosted Streamable HTTP endpoint (`https://mcp.signalhouse.io/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Signal House sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Signal House account.
- Logo: the official logo published in Signal House's `signalhouse-sms/signalhouse-plugin` repository on GitHub (`assets/logo.png`).
