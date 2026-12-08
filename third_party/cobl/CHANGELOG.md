# Changelog

All notable changes to this plugin will be documented here.

## 1.0.1

- Description, README intro, and capabilities table now use Cobl's own wording. Keywords and tags no longer mention RFPs, tenders, or bids.

## 1.0.0 - initial release

- Added the `cobl` MCP server pointing at Cobl's hosted MCP endpoint (`https://app.cobl.ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own Cobl account, and there is no API key or client ID to configure.
- Logo: Cobl's official mark, from the `cobl-ai` GitHub organization avatar, resized to 256×256.
