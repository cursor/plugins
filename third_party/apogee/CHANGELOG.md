# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `apogee` MCP server pointing at Apogee's hosted MCP endpoint (`https://app.apogee.ad/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Apogee account, and there is no API key or client ID to configure.
- Logo: Apogee's official mark, from Apogee's `ApogeeGIT/apogee-mcp` repository on GitHub (`logo.png`), resized to 256×256.
