# Reportei

Cursor plugin that connects agents to [Reportei](https://reportei.com), the marketing reporting platform, through Reportei's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Reportei aggregates 40+ marketing platforms (Meta Ads, Google Ads, Google Analytics 4, Instagram, LinkedIn, TikTok, Search Console, Shopify, HubSpot and more) into one account. Through this plugin an agent can pull metrics for any date range, compare periods, review campaigns and KPI goals, and create reports, dashboards, and scheduled automations for the projects (clients) in your Reportei company.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Reportei**.
3. Click **Install**, then complete the Reportei sign-in prompt and approve the consent screen.

Or run `/add-plugin reportei` in chat.

## MCP

```json
{
  "mcpServers": {
    "reportei": {
      "type": "http",
      "url": "https://app.reportei.com/mcp"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration (RFC 7591) against Reportei's authorization server at `app.reportei.com`; the sign-in and consent page is on `app.reportei.com`. Cursor registers itself and prompts for Reportei sign-in when the plugin connects, so there is no API key or client ID to configure. The single scope is `mcp:tools`, which covers all tools, resources, and prompts. Each user signs in with their own Reportei account, and the connection can see the companies and projects that user has access to.

## Before you connect

You need a Reportei account (Starter, PRO, or Premium plan) with at least one project that has a connected integration (for example Instagram, Google Analytics 4, or Facebook Ads). Metrics only exist for platforms already connected in Reportei; the MCP server does not connect new platforms. Report creation counts against your plan's report limits.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Company & projects | `get_company_settings`, `list_projects`, `get_project` | — |
| Integrations & metrics | `list_integrations`, `get_integration`, `list_metrics`, `get_metrics_data` | — |
| Reports & dashboards | `list_reports`, `get_report`, `list_dashboards`, `get_dashboard`, `list_templates` | `create_report`, `create_dashboard` |
| Analysis & campaigns | `get_performance_summary`, `compare_periods`, `get_top_content`, `get_channel_breakdown`, `get_campaign_summary`, `get_audience_insights` | — |
| Goals & KPIs | `list_goals`, `get_goal_progress` | `create_goal`, `update_goal` |
| Automations | `list_automations`, `get_automation` | `create_automation`, `update_automation`, `toggle_automation` |
| Timeline events | `list_timeline_events`, `get_timeline_event` | `create_timeline_event`, `update_timeline_event`, `delete_timeline_event` |
| Webhooks | `list_webhooks` | `create_webhook`, `update_webhook`, `delete_webhook` |

Reportei documents 40 tools at the time of writing, plus read-only `reportei://` resources (company settings, projects, integrations, reports, dashboards, automations, goals, timeline, templates, webhook event types) and six built-in analysis prompts (`client_monthly_report`, `ad_campaign_analysis`, `seo_health_check`, `cross_channel_comparison`, `social_media_audit`, `marketing_performance_review`). The hosted server is the source of truth for tool names and schemas; see [Reportei MCP Server](https://developers.reportei.com/mcp) for the current list. Call `list_projects` as a read-only smoke test after connecting.

## Notes

- A typical metrics request chains `list_projects` → `list_integrations` → `list_metrics` → `get_metrics_data`. Have the agent resolve the project and integration IDs first.
- `create_report`, `create_dashboard`, `create_goal`, `create_automation`, `create_webhook`, and the matching update tools change real data in your Reportei account. New automations start disabled; `toggle_automation` turns them on. Review what the agent proposes before confirming.
- `delete_timeline_event` and `delete_webhook` are permanent. Reports, dashboards, projects, and integrations cannot be deleted through the MCP server.
- Metrics can return `no_data_in_period` when an integration has no data for the range, or `expired_token` when that platform's connection needs to be renewed in Reportei.
- The server shares the Reportei API v2 rate limits.
- Revoke access by disconnecting the plugin in Cursor, or by deleting the MCP OAuth token under API Tokens in your Reportei account settings.

## Docs

- Reportei MCP Server: https://developers.reportei.com/mcp
- Reportei MCP overview: https://reportei.com/en/mcp/
- Server URL: https://app.reportei.com/mcp

Logo is Reportei's official mark, the icon published on app.reportei.com.

## License

MIT
