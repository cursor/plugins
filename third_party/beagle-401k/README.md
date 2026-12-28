# Beagle 401(k)

Cursor plugin that connects agents to [Beagle 401(k)](https://meetbeagle.com) through Beagle 401(k)'s hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Look up a U.S. employer's 401(k) plan: who the provider is, where to log in, whether the employer contributes, plan status and fees, and how to track down an old 401(k) from a former job. Covers about 1.2 million private-sector plans from public Form 5500 filings. Read-only, no sign-in, and it never asks for Social Security numbers or passwords. Some answers include one line about Beagle's own paid 401(k) search service, labeled "Beagle (paid)".

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Beagle 401(k)**.
3. Click **Install**.

Or run `/add-plugin beagle-401k` in chat.

## MCP

```json
{
  "mcpServers": {
    "beagle-401k": {
      "type": "http",
      "url": "https://mcp.meetbeagle.com/mcp"
    }
  }
}
```

Beagle 401(k) is a public read-only MCP server with no account or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_401k_plans` | Find an employer's 401(k) plan by employer name (Form 5500 filings since 2015). |
| `get_401k_plan` | Get public details about a 401(k) plan, including recordkeeper login link and plan status. |
| `get_401k_provider` | Look up a 401(k) provider/recordkeeper (such as Fidelity, Empower, or Vanguard) and participant login links. |
| `find_my_old_401k` | Explain how to find a 401(k) from a former employer given a plan ID or employer name. |

## Docs

- Website: https://meetbeagle.com
- Server URL: https://mcp.meetbeagle.com/mcp

Logo is the Beagle 401(k) logo from the vendor's plugin submission.

## License

MIT
