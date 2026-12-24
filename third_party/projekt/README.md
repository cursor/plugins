# Projekt

Cursor plugin that connects agents to [Projekt](https://projekt.works) through Projekt's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Projekt helps freelancers and consultants track client work, review invoice-based earnings, forecast future planned cash, and prepare invoices. Earnings-to-date uses issued invoice totals. Projected earnings adds future planned cash by currency, with minimum and maximum estimates, pricing warnings, and possible advance-billing overlap. Invoice previews account for engagement terms and work already reserved by drafts. You review invoice delivery before Projekt sends an email.

## Install

In Cursor, open **Settings -> Plugins**, search for **Projekt**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin projekt`.

## MCP

```json
{
  "mcpServers": {
    "projekt": {
      "type": "http",
      "url": "https://api.projekt.works/mcp"
    }
  }
}
```

Projekt uses OAuth 2.1 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Projekt account.

## What agents can do

| Area | Tools |
| --- | --- |
| Clients | `list_clients`, `create_client`, `update_client` |
| Engagements | `list_engagements`, `get_engagement`, `get_engagement_edit_context`, `create_engagement`, `edit_engagement`, `update_engagement`, `preview_engagement_edit`, `preview_engagement_lifecycle`, `complete_engagement`, `complete_engagement_payment_event`, `correct_engagement_completion`, `archive_engagement`, `restore_engagement` |
| Allocations | `list_allocations`, `create_allocation`, `update_allocation`, `delete_allocation` |
| Time Tracking & Sessions | `list_time_entries`, `create_time_entry`, `update_time_entry`, `upsert_time_entry`, `delete_time_entry`, `get_unbilled_time`, `list_active_time_sessions`, `get_active_time_session`, `get_time_session`, `start_time_session`, `update_time_session` |
| Invoices | `list_invoices`, `get_invoice`, `get_invoice_settings`, `get_invoice_work`, `create_invoice`, `create_invoice_from_unbilled_time`, `create_invoice_from_work`, `update_invoice`, `update_invoice_status`, `mark_invoice_paid`, `preview_invoice_work_refresh`, `refresh_invoice_work`, `preview_invoice_send`, `send_invoice` |
| Earnings, Projections & Summary | `get_earnings`, `get_actuals`, `get_projections`, `get_summary`, `get_meta` |

## Docs

- Website: https://projekt.works
- MCP server URL: https://api.projekt.works/mcp

Logo is the Projekt logo from the vendor's plugin submission.

## License

MIT
