# PeakAI

Cursor plugin that connects agents to [PeakAI](https://thepeakai.com) through PeakAI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search business contacts and companies in plain words, then get work emails, and mobile numbers or personal emails on request. Lookups use credits from your own PeakAI account.

## Install

Open Cursor Settings -> Plugins, search for **PeakAI**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin peakai`.

## MCP

```json
{
  "mcpServers": {
    "peakai": {
      "type": "http",
      "url": "https://mcp.thepeakai.com/mcp"
    }
  }
}
```

PeakAI supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own PeakAI account.

## What agents can do

### Search and account tools

| Tool | Description |
| --- | --- |
| `company_search` | Search companies by industry, size, or keyword |
| `search_filters` | List valid values for industries, seniority, and job functions |
| `recent_searches` | View recent searches so they can be reused |
| `get_balance` | Check your PeakAI credit balance and lookup prices |
| `team_usage` | View credits and lookups used by teammates (organization admins) |
| `invite_teammate` | Invite a teammate by email after confirmation (organization admins) |

### Contact lookup and enrichment (uses PeakAI account credits)

| Tool | Description |
| --- | --- |
| `find_work_email` | Find a work email from a profile URL |
| `find_personal_email` | Find a personal email on request |
| `find_phone` | Find a mobile number on request |
| `bulk_lookup` | Look up work emails (and optional phone or personal email) for up to 250 profiles |
| `lead_search` | Search people by title, company, location, and other filters |
| `lookalike_search` | Find people similar to a given profile |
| `lead_enrich` | Enrich a lead from a search with work email, phone, or personal email |
| `export_leads` | Export leads with work emails to CSV |

## Docs

- Website: https://thepeakai.com
- MCP server URL: https://mcp.thepeakai.com/mcp

Logo is the PeakAI logo from the vendor's plugin submission.

## License

MIT
