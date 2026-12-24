# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 (initial release)

- Added the `aipathway` MCP server at `https://connect.aipathway.com.au/api/mcp`.
- Auth is OAuth 2.0 with PKCE and dynamic client registration. No developer app or client ID needed.
- Reads Xero, ServiceM8 and Simpro. Writes promise-to-pay notes and drafts a person approves. Never sends invoices, approves bills or pays in Xero.
