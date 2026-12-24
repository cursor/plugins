# Platform Executive

Cursor plugin that connects agents to [Platform Executive](https://www.platformexecutive.com/data-api-strategic-intelligence/) through Platform Executive's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect directly to Platform Executive's strategic intelligence database. Search 7,100+ company SWOT analyses, city PEST strategic profiles, industry briefs, research studies, and the full 13-week Disruption Signal Monitor across 12 industries. Free anonymous access covers search, executive summaries, flagship Apple Inc and London reports, and all Disruption Signals; sign in via OAuth for full Premium and Corporate reports and side-by-side entity comparisons.

## Install

In Cursor, open **Settings -> Plugins**, search for **Platform Executive**, click **Install**, and complete the sign-in prompt if one appears.

Or install via command:

```
/add-plugin platform-executive
```

## MCP

```json
{
  "mcpServers": {
    "platform-executive": {
      "type": "http",
      "url": "https://mcp.platformexecutive.com/mcp"
    }
  }
}
```

Platform Executive supports anonymous read-only access as well as OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Sign in with a Platform Executive account for full Premium and Corporate reports.

## What agents can do

### Search

| Tool | Description |
| --- | --- |
| `search_intelligence` | Search company SWOTs, cities, industry hubs, insight studies, and journals |
| `search_research_studies` | Search market research studies; the full study content requires Premium access |

### Companies, Cities, and Industries

| Tool | Description |
| --- | --- |
| `get_company_swot` | Get a company profile and SWOT analysis; full reports other than Apple Inc require Premium access |
| `get_city_profile` | Get an economic and strategic city profile; full profiles other than London require Premium access |
| `get_industry_brief` | Get an industry hub briefing with recent changes and related journal links |
| `compare_entities` | Compare 2 to 3 companies or cities side by side; requires Premium or Corporate access |

### Disruption Signals

| Tool | Description |
| --- | --- |
| `get_disruption_signals` | Get Disruption Signal Monitor scores, pressure bands, weekly signals, commentary, and 13-week history across 12 industries |

## Docs

- Website: https://www.platformexecutive.com/data-api-strategic-intelligence/
- MCP Server URL: https://mcp.platformexecutive.com/mcp

Logo is the Platform Executive logo from the vendor's plugin submission.

## License

MIT
