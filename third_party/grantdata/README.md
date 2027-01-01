# GrantData

Cursor plugin that connects agents to [GrantData](https://grantdata.org/) through GrantData's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

GrantData is a nonprofit intelligence and grant research platform that helps nonprofits, foundations and researchers understand how philanthropic capital moves across the United States.

Built on public IRS Form 990 and 990-PF filings, GrantData connects nonprofit financials, historical grantmaking, foundation investments and relationships between funders and recipients. Its 15 read-only tools allow users to identify prospective funders, research organizations by name or EIN, compare peer financials, uncover shared funding relationships and investigate historical giving patterns directly within their AI workflow.

Explore the underlying data at https://grantdata.org/.

## Install

In Cursor, open **Settings -> Plugins**, search for **GrantData**, and click **Install**.

Or install via command:

```
/add-plugin grantdata
```

## MCP

```json
{
  "mcpServers": {
    "grantdata": {
      "type": "http",
      "url": "https://mcp.grantdata.org/mcp-public"
    }
  }
}
```

GrantData is a public read-only MCP server with no authentication required, so there is no account or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `get_foundation_investments` | Return IRS Form 990-PF Part II investment disclosures for a private foundation by EIN or name and period-end year. |
| `search_foundation_investments` | Search one period-end year across reported asset classes, strategies, mandates, fund or manager names, and filing descriptions. |
| `get_foundation_investment_coverage` | Return snapshot coverage and aggregate identified private holdings for a period-end year. |
| `list_research_workflows` | Discover the task-focused research guides and the methods they cover. |
| `get_research_workflow` | Read a workflow by the ID returned from `list_research_workflows`, including its reference paths. |
| `list_data_collections` | List research collections with live row counts, table update times, units, limitations, and browsing availability. |
| `browse_research_records` | Explore a collection returned by `list_data_collections` in bounded pages. |
| `search` | Find organizations by name or EIN and research papers by title or topic. |
| `fetch` | Read one ID returned by `search`, with a concise identity and historical rollup summary by default. |
| `find_peer_funders` | Compare historical funders of explicitly selected peer organizations. |
| `show_peer_funder_table` | Show the `find_peer_funders` comparison as a visual table for the same selected peer EINs. |
| `map_issue_funding` | Start with a supported issue taxonomy ID and state to find graph routes and profile-derived candidate organizations. |
| `search_interventions` | Find a supported issue taxonomy ID by label, ID, or reviewed entry phrase before mapping organizations and funding. |
| `expand_issue_funder` | Show filing rows for other recipient organizations of a selected funder EIN, state, and set of grant-purpose terms. |
| `compare_org_financials` | Read up to three filing tax years for one to ten selected EINs, with source links and contribution and revenue metrics. |

## Docs

- Website: https://grantdata.org/
- MCP Server URL: https://mcp.grantdata.org/mcp-public

Logo is the GrantData logo from the vendor's plugin submission.

## License

MIT
