# Impulso Pro

Cursor plugin that connects agents to [Impulso Pro](https://impulsopro.io) through Impulso Pro's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Look up and manage customers, quotes, invoices, jobs, visits, and finances in your Impulso Pro home service business, in English or Spanish. Requires an Impulso Pro account with an owner or admin role.

## Install

In Cursor, open **Settings -> Plugins**, search for **Impulso Pro**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin impulso-pro
```

## MCP

```json
{
  "mcpServers": {
    "impulso-pro": {
      "type": "http",
      "url": "https://app.impulsopro.io/api/mcp"
    }
  }
}
```

Impulso Pro supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Impulso Pro account.

## What agents can do

| Tool |
| --- |
| `add_catalog_item` |
| `add_client_address` |
| `add_visit_note` |
| `assign_visit_team` |
| `cancel_visit` |
| `complete_visit` |
| `convert_lead_to_client` |
| `convert_quote_to_job` |
| `create_client` |
| `create_invoice` |
| `create_job` |
| `create_quote` |
| `decide_pending_action` |
| `get_accounts_receivable` |
| `get_action_status` |
| `get_business_profile` |
| `get_client` |
| `get_client_activity` |
| `get_invoice` |
| `get_job` |
| `get_job_profitability` |
| `get_sales_tax` |
| `get_team` |
| `get_team_availability` |
| `get_team_clock_status` |
| `get_team_hours` |
| `get_visit` |
| `invite_team_member` |
| `list_completed_jobs` |
| `list_expenses` |
| `list_inactive_clients` |
| `list_job_profits` |
| `list_leads` |
| `list_new_clients` |
| `list_notifications` |
| `list_payments` |
| `list_pending_work` |
| `list_schedule` |
| `list_top_clients` |
| `list_top_services` |
| `mark_invoice_uncollectible` |
| `mark_quote_accepted` |
| `record_expense` |
| `record_payment` |
| `reschedule_visit` |
| `schedule_visit` |
| `search_catalog` |
| `search_clients` |
| `search_invoices` |
| `search_jobs` |
| `search_quotes` |
| `send_invoice` |
| `send_payment_reminder` |
| `send_quote` |
| `summarize_finances` |
| `summarize_quotes` |
| `trash_client` |
| `update_client` |
| `update_expense` |
| `update_quote` |
| `void_invoice` |

## Docs

- Website: https://impulsopro.io
- MCP Server: https://app.impulsopro.io/api/mcp

Logo is the Impulso Pro logo from the vendor's plugin submission.

## License

MIT
