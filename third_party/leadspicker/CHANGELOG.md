# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `leadspicker` MCP server pointing at Leadspicker's hosted MCP endpoint (`https://app.leadspicker.com/cursor/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with dynamic client registration through Leadspicker sign-in, so there is no API key or client ID to configure. Each user signs in with their own Leadspicker account.
- Logo: the official logo published in Leadspicker's `Leadspicker/leadspicker-cursor-plugin` repository on GitHub (`plugins/leadspicker/assets/logo.svg`).
