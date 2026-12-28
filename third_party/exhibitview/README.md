# ExhibitView

Cursor plugin that connects agents to [ExhibitView](https://exhibitview.net) through ExhibitView's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

ExhibitView Legaltech Intelligence lets your assistant answer questions about legaltech funding rounds, acquisitions and legal conferences from a researched dataset, with a source link on every record. Search 2026 deals, follow a company's history, summarize activity with totals per currency, and find legal and legaltech conferences through 2027. Free, read-only, no account or API key; updated every two weeks.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **ExhibitView**.
3. Click **Install**.

Or run `/add-plugin exhibitview` in chat.

## MCP

```json
{
  "mcpServers": {
    "exhibitview": {
      "type": "http",
      "url": "https://mcp.exhibitview.net/public/mcp"
    }
  }
}
```

ExhibitView is a public read-only MCP server with no sign-in or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_transactions` | Search legaltech deals with keywords or a short question ("AI contract review startups acquired"), or by company (name, domain or URL), buyer, investor, category, round, type... |
| `resolve_company` | Turn a company name, alias, domain or URL (harvey.ai, https://legora.com) into the exact names and transaction IDs in this dataset. Case- and accent-insensitive. |
| `get_transaction` | Retrieve one transaction with all milestones, source URLs, original report excerpts and conflicts. |
| `get_company_history` | Get all recorded funding and M&A history for a company, including its role as buyer or target, with original evidence. |
| `summarize_activity` | Count unique transactions and dated milestones, and compute conservative disclosed funding/debt subtotals by currency. Does not claim global market totals. |
| `search_events` | Search upcoming legaltech/legal conference candidates by dates, year, location, topic and format. Accepts keywords or a short question ("legaltech conferences in New York"). |
| `get_event` | Get a deduplicated event edition, original input claims, source URLs, notes and field conflicts. Supplied LLM verification dates are claims, not independent verification. |

## Docs

- Website: https://exhibitview.net
- Server URL: https://mcp.exhibitview.net/public/mcp

Logo is the ExhibitView logo from the vendor's plugin submission.

## License

MIT
