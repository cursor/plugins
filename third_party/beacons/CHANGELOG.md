# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `beacons` MCP server pointing at Beacons' hosted MCP endpoint (`https://beacons.ai/api/v001/creator/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Beacons account, and there is no API key or client ID to configure.
- Logo: Beacons' official mark, the site icon published on beacons.ai, fetched through Google's favicon service at 256×256.
