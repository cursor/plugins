# Xero

Cursor plugin that connects agents to [Xero](https://www.xero.com) through Xero's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Read a Xero organisation's invoices, contacts, payments, bank transactions, organisation settings, and reports: profit and loss, balance sheet, aged receivables and payables, and 1099. The server is read-only. Agents cannot create, edit, approve, reconcile, or pay anything in Xero.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Xero**.
3. Click **Install**, then complete the Xero sign-in prompt and choose the organisations to share on Xero's consent screen.

Or run `/add-plugin xero` in chat.

## MCP

```json
{
  "mcpServers": {
    "xero": {
      "type": "http",
      "url": "https://mcp.xero.com/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE against `identity.xero.com`, through Cursor's Xero app. You do not need a Xero developer app or a client ID. Each person signs in to Xero, so tool calls run with that person's Xero access.

## Scopes

The server asks for `openid`, `profile`, `email`, `offline_access`, `accounting.settings`, `accounting.settings.read`, `accounting.invoices.read`, `accounting.contacts.read`, `accounting.payments.read`, `accounting.banktransactions.read`, `accounting.reports.profitandloss.read`, `accounting.reports.balancesheet.read`, `accounting.reports.aged.read`, and `accounting.reports.tenninetynine.read`. `offline_access` is what makes Xero issue a refresh token. Access tokens last 30 minutes.

The server is the source of truth for tool names and schemas.

## Docs

- Xero AI and MCP: https://developer.xero.com/ai
- Xero OAuth 2.0 with PKCE: https://developer.xero.com/documentation/guides/oauth2/pkce-flow
- Xero OAuth 2.0 scopes: https://developer.xero.com/documentation/guides/oauth2/scopes/

Logo is Xero's official mark, from the `XeroAPI` GitHub organization.

## License

MIT
