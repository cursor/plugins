# Zenind

Cursor plugin that connects agents to [Zenind](https://www.zenind.com) through Zenind's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Compare US LLC and corporation formation costs, prepare formation drafts and check your Zenind companies, services and renewal dates. Ordering and payment stay on zenind.com.

## Install

Open Cursor Settings -> Plugins, search for **Zenind**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin zenind
```

## MCP

```json
{
  "mcpServers": {
    "zenind": {
      "type": "http",
      "url": "https://mcp.zenind.com/mcp"
    }
  }
}
```

Zenind requires OAuth sign-in with a Zenind account.

## What agents can do

| Tool | Description |
| --- | --- |
| `estimate_formation` | Compare formation plans and prices for a state and entity type. |
| `create_formation` | Save a new company formation draft. Nothing is filed or paid. |
| `formation_progress` | Check what a formation draft is missing, and get a private checkout link when it is ready. |
| `update_formation_profile` | Update an unfiled formation draft. Nothing is filed or paid. |
| `reset_formation_choice` | Replace a saved choice on a formation draft and discard the details that depend on it, after you confirm. |
| `import_company` | Add a business that is already formed to your account. |
| `list_companies` | List the companies your Zenind account can access. |
| `company_status` | View a company's name, state, entity type, and status. |
| `company_checklist` | View a company's renewal and event reminders. |
| `current_services` | View a company's current Zenind services and when they expire. |
| `service_options` | Check whether a certificate, registered agent, or compliance service is available for a company in a state. |
| `dashboard_link` | Get a private, single-use link to your Zenind dashboard for a service or banking. It expires after 15 minutes. |
| `operation_status` | Check the status of a company creation, import, or dashboard link. |

## Docs

- Website: https://www.zenind.com
- MCP server: https://mcp.zenind.com/mcp

Logo is the Zenind logo provided by Zenind.

## License

MIT
