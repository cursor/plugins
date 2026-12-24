# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `adplug` MCP server pointing at AdPlug's hosted MCP endpoint (`https://api.adplug.app/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.1 with AdPlug sign-in (dynamic client registration and PKCE), so there is no API key or client ID to configure. Each user signs in with their own AdPlug account.
- Logo: the official logo published in AdPlug's `adplug-app/adplug-cursor-plugin` repository on GitHub (`assets/logo.png`).
