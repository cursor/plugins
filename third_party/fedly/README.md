# Fedly

Cursor plugin that connects agents to [Fedly](https://fedly.ai) through Fedly's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search open SAM.gov bids, USAspending awards, agency procurement information, and government contractors, with ranked matches and bid analysis for connected workspaces.

## Install

Open Cursor Settings -> Plugins, search for **Fedly**, click **Install**, and sign in when prompted to use workspace tools. Or run:

```
/add-plugin fedly
```

## MCP

```json
{
  "mcpServers": {
    "fedly": {
      "type": "http",
      "url": "https://fedly.ai/mcp"
    }
  }
}
```

Some tools work without sign-in. Workspace tools need OAuth sign-in to a Fedly account.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_opportunities` | Search open US federal contract opportunities from SAM.gov by keyword, NAICS code, agency, set-aside, notice type, or response deadline. |
| `get_opportunity` | Get details for a SAM.gov solicitation by notice ID, including status, deadline, NAICS and PSC codes, set-aside, contracting officer contact, and source link. |
| `search_awards` | Search past US federal contract awards from USAspending.gov and SAM.gov by contracting office, agency, recipient, date range, or keyword. |
| `get_agency_intelligence` | Get procurement information for a federal agency, including active solicitation count, top NAICS codes, notable contractors, and sample open opportunities. |
| `search_contractors` | Search active SAM.gov-registered federal contractors and their award history by keyword, state, NAICS code, certification, or UEI. |
| `get_my_matches` | Get open SAM.gov solicitations ranked for the signed-in company workspace, which requires a connected Fedly account. |
| `get_incumbents` | Identify likely incumbent contractors and recompete timing signals for a SAM.gov solicitation, which requires a connected Fedly account on a trial or paid plan. |
| `search_teaming_partners` | Search SAM.gov contractors in natural language for teaming partners ranked by capability and past performance, which requires a connected Fedly account on a trial or paid plan. |
| `generate_capture_pack` | Generate a bid or no-bid Capture Pack for a SAM.gov notice tailored to the company profile, which requires a connected Fedly account and uses one monthly credit on trial and Starter plans. |
| `get_account_status` | Check the connected Fedly workspace's plan, trial status, remaining monthly allowances, and company profile summary. |

## Docs

- Website: https://fedly.ai
- MCP server: https://fedly.ai/mcp

Logo is the Fedly logo provided by Fedly.

## License

MIT
