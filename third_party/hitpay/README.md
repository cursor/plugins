# HitPay

Cursor plugin that connects agents to [HitPay](https://hitpayapp.com), the payments platform for small and medium businesses, through HitPay's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Read sales summaries and analytics, charges and refunds, payouts and balances, orders, invoices, payment links, account status, and BillPay bills and vendors for the connected HitPay business, and create payment links, invoices, products, and recurring plans.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **HitPay**.
3. Click **Install**, then complete the HitPay sign-in prompt, pick the business to connect under **Connect as**, and approve.

Or run `/add-plugin hitpay` in chat.

In Grok Bot, open **Settings → Plugins**, install **HitPay**, and complete the same HitPay sign-in.

## MCP

```json
{
  "mcpServers": {
    "hitpay": {
      "type": "http",
      "url": "https://mcp.hit-pay.com/",
      "placement": "server"
    }
  }
}
```

The server is served at the root path of `mcp.hit-pay.com` (there is no `/mcp` suffix). Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration. Discovery is at `mcp.hit-pay.com/.well-known/oauth-protected-resource` and `/.well-known/oauth-authorization-server`; registration and tokens are on `mcp.hit-pay.com` and the sign-in and consent page is on `dashboard.hit-pay.com`. Cursor registers itself and prompts for HitPay sign-in when the plugin connects, so there is no API key or client ID to configure. The server requests the single `mcp:use` scope. Each connection is scoped to the one business you pick on the consent screen.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. HitPay's registration endpoint accepts localhost and https Cursor callbacks and rejects custom-scheme URIs.

## Before you connect

You need a HitPay account with the **owner** or **admin** role on the business you want to connect; other team-member roles (such as staff or cashier) cannot authorize a connection. The server works with live accounts only, not the sandbox. Each connection sees one business; disconnect and reconnect to switch businesses. Calls are rate limited to 30 requests per minute per business.

## What agents can do

| Area | Tools |
| --- | --- |
| Sales & analytics | `get_sales_summary`, `get_top_products`, `get_sales_by_payment_method`, `get_sales_by_category`, `get_transactions_volume`, `get_channel_distribution`, `get_growth_indicator` |
| Transactions | `list_charges`, `get_charge_details`, `get_charge_refunds` |
| Payouts & balances | `list_payouts`, `get_payout_schedule`, `get_balances` |
| Commerce records | `list_orders`, `list_invoices`, `list_payment_links`, `get_payment_link` |
| Account | `get_payment_methods`, `get_verification_status`, `get_integrations` |
| BillPay | `list_bills`, `get_bill`, `list_vendors`, `get_vendor` — listed only when the business has BillPay |
| Create | `create_payment_link`, `create_invoice`, `create_product`, `create_recurring_plan` |

HitPay documents 24 tools for every connected business (20 read, 4 create) plus the 4 BillPay read tools at the time of writing. The hosted server is the source of truth for tool names and schemas; see the [HitPay MCP Server guide](https://docs.hitpayapp.com/apis/guide/mcp-server) for the current list. Call `get_balances` or `get_sales_summary` as a read-only smoke test after connecting.

## Notes

- The only write operations are the four `create_*` tools. The server does not refund, cancel, or modify transactions, move payouts or transfers, submit, approve, fund, or pay bills, or change account settings, payment methods, or team members.
- Payment links, invoices, products, and recurring plans the agent creates are live on the connected business and appear in the HitPay dashboard, where they can be deactivated. `create_invoice` can email the invoice to the customer; confirm the amount, currency, and recipient before approving.
- Bills awaiting approval come back with an `approve_url` that opens the bill in the HitPay dashboard; approval happens there, not through the agent. Vendor bank details are never returned.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- HitPay MCP Server guide: https://docs.hitpayapp.com/apis/guide/mcp-server
- Use the HitPay MCP Server in Cursor: https://hitpayapp.com/mcp/cursor
- BillPay on the MCP Server (changelog): https://docs.hitpayapp.com/changelog/2026-10-08-mcp-bill-pay
- HitPay API docs: https://docs.hitpayapp.com
- Server URL: https://mcp.hit-pay.com/

Logo is HitPay's official circular "H" mark, the favicon published on hitpayapp.com.

## License

MIT
