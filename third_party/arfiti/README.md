# Arfiti

Cursor plugin that connects agents to [Arfiti](https://arfiti.com) through Arfiti's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Finance system for agents and teams: ledger, invoices, bills, payroll, reports and approvals.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Arfiti**.
3. Click **Install**, then complete the Arfiti sign-in prompt.

Or run `/add-plugin arfiti` in chat.

## MCP

```json
{
  "mcpServers": {
    "arfiti": {
      "type": "http",
      "url": "https://mcp.arfiti.com/streamable/mcp"
    }
  }
}
```

Arfiti supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Category | Tools |
| --- | --- |
| Reporting & Queries | `query`, `get_entity`, `generate_report`, `convert_currency`, `get_effective_item_price`, `read_attachment`, `health_check`, `get_guidance` |
| Submissions & Workflows | `submit`, `get_submissions`, `manage_submissions`, `get_workflow`, `manage_workflow`, `send_notification_email` |
| Organization & Onboarding | `get_organization`, `manage_organization`, `get_onboarding`, `manage_onboarding`, `get_imports`, `manage_imports` |
| Agents & Connectors | `get_agents`, `manage_agents`, `get_connectors`, `manage_connectors` |

## Docs

- Website: https://arfiti.com
- Server URL: https://mcp.arfiti.com/streamable/mcp

Logo is the Arfiti logo from the vendor's plugin submission.

## License

MIT
