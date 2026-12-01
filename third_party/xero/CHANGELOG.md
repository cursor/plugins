# Changelog

All notable changes to this plugin will be documented here.

## 2.0.0 — remote MCP server

- The `xero` MCP server now points at Xero's remote endpoint, `https://mcp.xero.com/mcp`, instead of running `@xeroapi/xero-mcp-server` locally over stdio. `npx` is no longer needed.
- Auth is Xero sign-in with OAuth 2.0 and PKCE. Replaced the `XERO_CLIENT_ID` and `XERO_CLIENT_SECRET` variables with one required `CLIENT_ID`, the client ID of a Xero app that uses PKCE. Xero no longer sells new Custom Connections from 1 December 2026.
- The server is read-only. Payroll, quotes, journals, items, and every create and update tool are no longer available.
- No minimum client version, so the plugin is no longer limited to Cursor 3.13 and later.
- README: replaced the Custom Connection setup with the PKCE app setup and Cursor's redirect URIs.

## 1.0.0 — initial release

- Added the `xero` MCP server, running `@xeroapi/xero-mcp-server` locally over stdio.
- Auth uses a Xero Custom Connection client ID and secret supplied by the user.
- Logo: Xero's official mark, from the `XeroAPI` GitHub organization.
