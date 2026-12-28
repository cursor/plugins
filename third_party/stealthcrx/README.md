# StealthCRX

Cursor plugin that connects agents to [StealthCRX](https://stealthcrx.com) through StealthCRX's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about your residential construction sites. StealthCRX gives your agent read-only access to your sites' daily reports and findings, with a link to each day's report as evidence.

## Install

In Cursor, open **Settings -> Plugins**, search for **StealthCRX**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin stealthcrx`.

## MCP

```json
{
  "mcpServers": {
    "stealthcrx": {
      "type": "http",
      "url": "https://mcp.stealthcrx.com/mcp"
    }
  }
}
```

StealthCRX uses OAuth sign-in with your StealthCRX account, so there is no client ID or API key to configure. Each person signs in with their own account and gets read-only access to their jobsites.

## What agents can do

| Category | Tool | What it does |
| --- | --- | --- |
| Jobsites | `list_sites` | Lists jobsites the account can read, including site key, display name, customer, and `report_url` (optional `customer` filter). |
| Findings | `get_findings` | Reads findings over a date range (`YYYY-MM-DD`) with optional `site`, `customer`, `category`, and `limit` filters. |
| Daily reports | `get_report` | Reads one day's report text for a jobsite and returns its `report_url`. |

## Docs

- Website: https://stealthcrx.com
- MCP server: https://mcp.stealthcrx.com/mcp

Logo is the StealthCRX logo from the vendor's plugin submission.

## License

MIT
