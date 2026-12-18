# Leapio

Cursor plugin that connects agents to [Leapio](https://www.leapio.com) through Leapio's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Go-to-market analytics that drive revenue and action, not just insights. Query your Leapio events, funnels, retention, companies, and revenue, research accounts, and qualify leads.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Leapio**.
3. Click **Install**, then complete the Leapio sign-in prompt.

Or run `/add-plugin leapio` in chat.

## MCP

```json
{
  "mcpServers": {
    "leapio": {
      "type": "http",
      "url": "https://api.leapio.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Leapio sign-in at `api.leapio.com`. Leapio supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Leapio account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `list_event_names`, `list_event_properties`, `get_property_values`, `count_events`, `count_events_per_day`, `count_events_cumulative_per_day`, `count_unique_users`, `count_unique_users_per_day`, `aggregate_by_property`, `search_events`, `query_funnel`, `query_user_journeys`, `query_retention`, `top_companies`, `get_company_metrics`, `company_revenue_timeseries`, `company_top_users`, `lookup_company`, `create_target_account`, `get_company_profile`, `build_company_profile`, `get_company_profile_build`, `update_company_profile`, `top_groups`, `get_group_metrics`, `group_top_users`, `revenue_metrics`, `revenue_timeseries`, `revenue_by_attribution`, `revenue_by_property`, `top_accounts_by_revenue`, `ltv_cohorts`, `get_user_profile`, `list_user_sessions`, `user_activity_timeseries`, `user_device_geo`, `user_referrers`, `user_top_pages`, `list_projects`, `list_actions`, `get_action`, `get_action_run`, `research_prospect`, `qualify_lead`, `draft_outreach`, `search_docs` |

## Docs

- Website: https://www.leapio.com
- Server URL: https://api.leapio.com/mcp

Logo is the Leapio logo from the vendor's plugin submission.

## License

MIT
