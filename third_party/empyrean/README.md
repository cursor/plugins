# Empyrean

Cursor plugin that connects agents to [Empyrean](https://empyreandynamics.ca) through Empyrean's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Empyrean runs the back office of a small business from the AI assistant the owner already uses: email, calendar, records, invoices, Canadian payroll and documents.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Empyrean**.
3. Click **Install**, then complete the Empyrean sign-in prompt.

Or run `/add-plugin empyrean` in chat.

## MCP

```json
{
  "mcpServers": {
    "empyrean": {
      "type": "http",
      "url": "https://app.empyreandynamics.ca/api/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Empyrean sign-in. Empyrean supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Empyrean account.

## What agents can do

| Category | Tools |
| --- | --- |
| Schedule & Operations | `schedule`, `get_day`, `overview`, `ops`, `routines`, `capacity`, `adjust_capacity`, `update_capacity`, `workers` |
| Work Items & Requests | `find_work_items`, `get_work_item`, `edit_work_item`, `requests`, `escalations`, `resolve_escalation`, `notes`, `parties`, `search` |
| Invoicing, Quotes & Payroll | `prepare_invoices`, `get_invoice`, `edit_invoice`, `invoice_status`, `record_payment`, `quotes`, `payroll`, `time_entries`, `record_time`, `decide_time` |
| Documents, Account & System | `account`, `account_status`, `agreements`, `agreements_panel_accept`, `apply`, `compute`, `export_file`, `get_config`, `ingest`, `report_problem`, `skill`, `templates` |

## Docs

- Website: https://empyreandynamics.ca
- Server URL: https://app.empyreandynamics.ca/api/mcp

Logo is the Empyrean logo from the vendor's plugin submission.

## License

MIT
