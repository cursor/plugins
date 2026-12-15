# Changelog

All notable changes to this plugin will be documented here.

## 1.0.1

- Description now uses PaidSync's wording and names each ad platform it covers.

## 1.0.0 - initial release

- Added the `paidsync` MCP server pointing at PaidSync.ai's hosted MCP endpoint (`https://mcp.paidsync.ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration and PaidSync.ai sign-in, so there is no API key or client ID to configure. Each user signs in with their own PaidSync.ai account.
- Logo: PaidSync.ai's official site icon, published at https://paidsync.ai/assets/home/brand/favicon-192.png.
