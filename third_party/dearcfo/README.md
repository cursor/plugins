# Dear CFO

Cursor plugin that connects agents to [Dear CFO](https://dearcfo.com) through Dear CFO's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask Grok about your company's own numbers: P&L, balance sheet, and cash flow from QuickBooks/Xero, your Integrated Financial Model with forecast, Monday Morning Metrics, synced CRM and payments data, documents, and your scorecard. Each person signs in with their own Dear CFO login and sees only what they can in the app. Read-only.

## Install

Open Cursor Settings -> Plugins, search for Dear CFO, click Install, and complete the sign-in prompt. You can also run `/add-plugin dearcfo`.

## MCP

```json
{
  "mcpServers": {
    "dearcfo": {
      "type": "http",
      "url": "https://app.dearcfo.com/api/mcp",
      "placement": "server"
    }
  }
}
```

Dear CFO supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Dear CFO account.

## What agents can do

| Tool |
| --- |
| `get_workspace_overview` |
| `list_tables` |
| `read_reports` |
| `run_sql` |
| `read_scorecard` |

## Docs

- Website: https://dearcfo.com
- MCP Server URL: `https://app.dearcfo.com/api/mcp`

Logo is the Dear CFO logo from the vendor's plugin submission.

## License

MIT
