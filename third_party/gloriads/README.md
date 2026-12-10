# Gloriads

Cursor plugin that connects agents to [Gloriads](https://gloriads.com) through Gloriads's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask Grok about your Amazon Ads: spend, sales, ACOS, campaigns, keywords, search terms and rules across every marketplace. Read-only, the same figures as your Gloriads dashboard.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Gloriads**.
3. Click **Install**, then complete the Gloriads sign-in prompt.

Or run `/add-plugin gloriads` in chat.

## MCP

```json
{
  "mcpServers": {
    "gloriads": {
      "type": "http",
      "url": "https://gloriads.com/api/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Gloriads sign-in at `gloriads.com`. Gloriads supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Gloriads account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account | `get_account`, `list_marketplaces`, `list_notifications` |
| Reports | `get_summary`, `get_timeline`, `get_products_report`, `get_placements_report`, `get_impression_share`, `get_targets_report`, `get_search_terms_report`, `get_hourly_report`, `get_budget_insights`, `get_attribution_report`, `get_streaming_tv_report`, `get_shopper_journeys`, `list_client_reports` |
| Campaigns, ads, and products | `list_campaigns`, `list_ad_groups`, `list_targets`, `list_ads`, `list_labels`, `list_campaign_templates`, `get_campaign_template`, `list_products`, `list_amc_audiences` |
| Budgets and invoices | `list_budgets`, `list_invoices` |
| Keyword lists | `list_library_lists`, `get_never_negate_lists`, `get_library_list` |
| Rules and automation | `list_rules`, `get_rule_settings`, `get_rule`, `list_rule_runs`, `list_strategies`, `list_rule_templates`, `list_dayparting_schedules` |
| Activity | `list_activity`, `get_activity`, `list_activity_lines` |

## Docs

- Website: https://gloriads.com
- Server URL: https://gloriads.com/api/mcp

Logo is the Gloriads logo from the vendor's plugin submission.

## License

MIT
