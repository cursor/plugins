# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `phrase` MCP server pointing at Phrase's hosted EU data center endpoint (`https://mcp.eu.phrase.com`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration and Phrase sign-in, so there is no API key or client ID to configure. Each user signs in with their own Phrase account.
- Logo: the official logo published in Phrase's `phrase/phrase-mcp-registry` repository on GitHub (`assets/logo.png`).
