# Changelog

All notable changes to this plugin will be documented here.

## 2.0.0 — hosted MCP server

- The `xero` MCP server now points at Cursor's hosted endpoint, `https://api.cursor.com/rest-mcp/xero/mcp`, instead of running `@xeroapi/xero-mcp-server` locally over stdio.
- Auth is Xero sign-in with OAuth 2.0 and PKCE through Cursor's Xero app. Dropped the `XERO_CLIENT_ID` and `XERO_CLIENT_SECRET` plugin variables, so no Custom Connection is needed.
- Grok Bot 0.30 and Sand 0.30 or newer only, and never allowed in Cursor.
- Tools cover the chart of accounts, contacts, invoices, payments, bank transactions, and the profit and loss, balance sheet, and trial balance reports. Creates are limited to contacts and draft invoices. Payroll, quotes, and journals are no longer available.
- README: replaced the Custom Connection setup with the install-and-sign-in path.

## 1.0.0 — initial release

- Added the `xero` MCP server, running `@xeroapi/xero-mcp-server` locally over stdio.
- Auth uses a Xero Custom Connection client ID and secret supplied by the user.
- Logo: Xero's official mark, from the `XeroAPI` GitHub organization.
