# OpenRush

Cursor plugin that connects agents to [OpenRush](https://openrush.com) through OpenRush's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect OpenRush to Grok to research keywords, analyze competitors, check live Google search results, and track your own search traffic and ad spend. It can pull real ranking data from live Google SERPs and a full search index, find your competitors and keyword gaps, audit a site for issues, and read your Google Search Console, Google Analytics, and Google Ads for real clicks, sources, positions, spend, and conversions. Useful for finding keywords to target, seeing why a competitor outranks you, tracking your website traffic over time, or seeing which campaigns are paying off.

## Install

Open Cursor Settings -> Plugins, search for **OpenRush**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin openrush
```

## MCP

```json
{
  "mcpServers": {
    "openrush": {
      "type": "http",
      "url": "https://api.openrush.com/mcp"
    }
  }
}
```

OpenRush requires OAuth sign-in with an OpenRush account.

## What agents can do

| Tool | Description |
| --- | --- |
| `inspect_domain` | Get a snapshot of a domain's top keywords, top pages, estimated traffic, and likely competitors. |
| `discover_competitors` | Find organic search competitors for a domain or set of keywords. |
| `research_keywords` | Expand a seed term into a ranked list of keywords. |
| `compare_keyword_coverage` | Find keywords where competitors rank and you do not, or where you are losing. |
| `inspect_backlinks` | Inspect the sites and pages linking to a domain. |
| `compare_backlink_gap` | Find sites that link to your competitors, with the ones that already link to you flagged. |
| `inspect_serp` | See live Google search results for a query. |
| `inspect_search_visibility` | Check where a domain ranks across a set of keywords. |
| `inspect_ai_visibility` | See how often a domain is cited in AI answers, alone or against competitors. |
| `discover_ai_citations` | Find which domains AI answers cite most in a category. |
| `check_ai_answers` | Ask ChatGPT and Gemini up to 5 questions and see which brands and sites they mention. |
| `audit_site` | Audit a site for technical and content issues, such as broken links and slow pages. |
| `inspect_keyword` | Get details on one keyword. |
| `inspect_page` | Get details on one page URL. |
| `get_search_performance` | View your Google Search Console clicks, impressions, click-through rate, and average position. |
| `get_website_analytics` | View your Google Analytics sessions, users, page views, and engagement. |
| `get_ad_performance` | View your Google Ads spend, clicks, conversions, and return on ad spend. |
| `get_ad_campaigns` | View your Google Ads campaigns, budgets, targeting, keywords, and ads. |
| `list_connections` | List your connected websites and ad accounts. |
| `export_dataset` | Get the full dataset behind an earlier result. |
| `create_monitor` | Create a monitor that runs recurring checks, starting right away. |
| `get_monitor_history` | View a monitor's metrics and changes over time. |
| `log_change` | Record a change you made to a domain, page, or keyword. |
| `list_monitors` | List your monitors with their status, cost, and remaining credits. |
| `update_monitor` | Rename, reschedule, pause, resume, run, or delete a monitor. |

## Docs

- Website: https://openrush.com
- MCP server: https://api.openrush.com/mcp

Logo is the OpenRush logo provided by OpenRush.

## License

MIT
