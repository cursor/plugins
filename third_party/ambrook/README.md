# Ambrook

Cursor plugin that connects agents to [Ambrook](https://ambrook.com/mcp-server), the accounting and bookkeeping platform, through Ambrook's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Read profit and loss and balance sheet reports; list and look up transactions, invoices, bills, accounts, estimates, contacts, reconciliations, tags, and attachments; find transactions that still need a category, with Ambrook's suggestions; export records and financial statements as files and get import templates; link back to each record in Ambrook; and search the Ambrook help center. The connection is read-only.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Ambrook**.
3. Click **Install**, then complete the Ambrook sign-in prompt and approve access.

Or run `/add-plugin ambrook` in chat.

In Grok Bot, open **Settings → Plugins**, install **Ambrook**, and complete the same Ambrook sign-in.

## MCP

```json
{
  "mcpServers": {
    "ambrook": {
      "type": "http",
      "url": "https://api.ambrook.com/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth through Ambrook sign-in, with dynamic client registration and the read-only `external_mcp:read` scope. Cursor or Grok Bot prompts for it when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own Ambrook account and sees only the businesses that account can access.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

The Ambrook MCP server is in beta. You need an Ambrook account with the AI connection turned on; if connecting fails or says "not found", [request access](https://ambrook.com/pilot).

## What agents can do

| Area | Capabilities |
| --- | --- |
| Business and links | Identify the accessible businesses, the default one, and each business's local date (`whoami`); build links to records in Ambrook (`get_app_links`) |
| Financial statements | Profit and loss, grouped by month and on a chosen accounting basis (`query_profit_and_loss`); balance sheet (`query_balance_sheet`) |
| Transactions | List transactions, including those missing a category or enterprise tag (`list_transactions`); read one transaction with Ambrook's suggested categories (`get_transaction`) |
| Invoices and bills | Unpaid and overdue customer invoices with outstanding totals (`list_invoices`); bills due (`list_bills`) |
| Accounts and other records | Accounts (`list_accounts`); estimates, contacts, reconciliations, and tags |
| Attachments | Find and retrieve files (`list_attachments`, `get_attachment`) |
| Exports and templates | Export records as CSV, Excel, or a receipts ZIP (`export_data`); export profit and loss or a balance sheet as CSV, Excel, HTML, or PDF (`export_financial_report`); get invoice or bill import templates (`get_import_template`) |
| Help | Search the Ambrook help center |

Ambrook documents these tools; the areas without a tool name are described the same way in its plugin README. The hosted server is the source of truth for tool names and schemas; see [Ambrook's plugin repository](https://github.com/ambrook/ambrook-plugin) for the current list. Call `whoami` as a read-only smoke test after connecting.

## Notes

- The server cannot create or change records, send invoices, pay bills, or move money. Open the linked record in Ambrook to make a change.
- Use exact dates. Relative dates like "last month" can land on the wrong period, so the agent should resolve them from the business's local date in `whoami`. For `query_profit_and_loss` and `query_balance_sheet`, the `start` and `end` dates are inclusive.
- Amounts come back in cents. Let Ambrook's reports and totals do the math rather than having the agent add long lists.
- Some connections do not offer `export_financial_report` yet. When an export is over the size limit, the tool returns a `downloadUrl` to open in a browser signed in to Ambrook.
- Vendor 1099 reports, Ambrook Wallet statements, and Wallet good standing letters are not available through the connection; download them in Ambrook.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Ambrook MCP server: https://ambrook.com/mcp-server
- Ambrook plugin repository: https://github.com/ambrook/ambrook-plugin
- Request access: https://ambrook.com/pilot
- Server URL: https://api.ambrook.com/mcp

Logo is the official logo published in Ambrook's `ambrook/ambrook-plugin` repository on GitHub (`cursor-plugin/assets/ambrook-icon.png`).

## License

MIT
