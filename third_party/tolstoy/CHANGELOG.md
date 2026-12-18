# Changelog

All notable changes to this plugin will be documented here.

## 1.0.1

- Description now matches the one in Tolstoy's `GoTolstoy/mcp` repository.
- Logo: the current `assets/icon.png` from Tolstoy's `GoTolstoy/mcp` repository (commit `6b38da7`), resized to 256×256.

## 1.0.0 - initial release

- Added the `tolstoy` MCP server pointing at Tolstoy's hosted Streamable HTTP endpoint (`https://apilb.gotolstoy.com/mcp/v1/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.1 with PKCE and dynamic client registration through Tolstoy sign-in. Each connection is bound to the Tolstoy workspace you authorize, and there is no API key or client ID to configure.
- Logo: the official logo published in Tolstoy's `GoTolstoy/mcp` repository on GitHub (`assets/icon.png`).
