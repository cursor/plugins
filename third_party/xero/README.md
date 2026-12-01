# Xero

Cursor plugin that connects Grok Bot to [Xero](https://www.xero.com) through Cursor's remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Read a Xero organisation's chart of accounts, contacts, invoices, payments, bank transactions, and reports, and create contacts and draft invoices. Creates go through Grok Bot's write approval like any other write.

## Install

1. Open **Grok Bot Settings → Plugins**.
2. Search for **Xero**.
3. Click **Install**, then complete the Xero sign-in prompt.

## MCP

```json
{
  "mcpServers": {
    "xero": {
      "type": "http",
      "url": "https://api.cursor.com/rest-mcp/xero/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE against Xero, with the scopes `openid`, `profile`, `email`, `offline_access`, `accounting.settings.read`, `accounting.contacts`, `accounting.invoices`, `accounting.payments.read`, `accounting.banktransactions.read`, `accounting.reports.profitandloss.read`, `accounting.reports.balancesheet.read`, and `accounting.reports.trialbalance.read`. Grok Bot prompts for Xero sign-in when the plugin connects. You do not need a Xero developer app or a client ID.

On Xero's consent screen you choose which organisations the connection reaches. When it reaches more than one, `list_connections` returns each organisation's `tenantId`, and every other tool takes one.

## Tools

- **Organisation:** `list_connections`, `get_organisation`, `list_accounts`
- **Contacts:** `list_contacts`, `get_contact`, `create_contact`
- **Invoices and payments:** `list_invoices`, `get_invoice`, `create_invoice`, `list_payments`, `list_bank_transactions`
- **Reports:** `get_profit_and_loss`, `get_balance_sheet`, `get_trial_balance`

`create_invoice` always creates a `DRAFT`. Nothing posts to the ledger or reaches the contact until someone approves it in Xero. No tool edits, approves, pays, voids, or deletes a record.

## Docs

- Xero Accounting API: https://developer.xero.com/documentation/api/accounting/overview
- Xero OAuth 2.0 scopes: https://developer.xero.com/documentation/guides/oauth2/scopes/

Logo is Xero's official mark, from the `XeroAPI` GitHub organization.
