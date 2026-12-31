# Adpulze

Cursor plugin that connects agents to [Adpulze](https://adpulze.io) through Adpulze's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Adpulze helps performance marketers and sales teams review call outcomes, closer performance, campaign metrics, objections, live Meta ad delivery metrics, and paid and organic ad attribution. Users sign in with an existing Adpulze account and can optionally record call outcomes when they grant write access.

## Install

Open Cursor Settings -> Plugins, search for **Adpulze**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin adpulze
```

## MCP

```json
{
  "mcpServers": {
    "adpulze": {
      "type": "http",
      "url": "https://api.adpulze.io/mcp"
    }
  }
}
```

Adpulze requires OAuth sign-in with an Adpulze account. The server supports dynamic client registration, so there is no client ID or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `calls_list` | List calls for a chosen view or period, with client, closer, schedule, latest status, and source. |
| `calls_search` | Find calls by client name, email, phone, or call ID. |
| `calls_get` | Get one call's details, including status, closer, contact, revenue, form answers, and first and last click attribution. |
| `metrics_closers` | Get calls, attendance, sales, close rate, and time to mark outcomes for each closer. |
| `metrics_overview` | Get Campaign Dashboard totals for a period, including funnel counts, rates, revenue, cash, Meta spend, ad profit, ROAS, and costs. |
| `objections_list` | List objections for a period, with closed and non-closed counts and shares and the ad profit still to win. |
| `attribution_list` | Get paid Meta counts, revenue, and ad profit by campaign, ad set, or ad. |
| `organic_attribution_list` | Get attribution figures for each organic source. |
| `meta_delivery_metrics` | Get live impressions, reach, frequency, CTR, CPM, CPC, and spend from Meta Ads Manager. |
| `segments_breakdown` | Break down opportunities and revenue by the answer to one form question. |
| `get_agent_skill` | Get an Adpulze guide explaining how figures are counted, which tool answers which question, and how to record call outcomes. |
| `calls_record_outcome` | Record the complete outcome of one call, replacing any existing outcome, when write access is granted. |

## Docs

- Website: https://adpulze.io
- MCP server: https://api.adpulze.io/mcp

Logo is the Adpulze logo provided by Adpulze.

## License

MIT
