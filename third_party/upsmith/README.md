# UpSmith

Cursor plugin that connects agents to [UpSmith](https://upsmith.com) through UpSmith's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

UpSmith runs AI agents for home-services shops (HVAC, plumbing, electrical). This plugin lets shop owners and staff use Grok to operate their UpSmith agents.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **UpSmith** and click Install.
3. Complete the UpSmith sign-in prompt.

Or run `/add-plugin upsmith`.

## MCP

```json
{
  "mcpServers": {
    "upsmith": {
      "type": "http",
      "url": "https://mcp.upsmith.ai/mcp"
    }
  }
}
```

UpSmith uses OAuth sign-in with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own UpSmith account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Reports and analytics | Find reports and tables, read metrics and report data, run queries and forecast metrics | `discover_reports`, `search_reports`, `search_analytics_catalog`, `describe_tables`, `describe_columns`, `describe_metric_dimensions`, `query_metrics`, `aggregate_report_data`, `pull_report_data`, `run_query`, `forecast_metric` |
| Hours and availability | Read office hours, holidays, day-of-week settings, lead times, service areas and availability policies, and preview policy changes | `get_office_hours`, `get_holiday_settings`, `get_day_of_week`, `get_lead_time`, `get_lead_time_catalog`, `preview_lead_time`, `get_service_area_policy`, `list_availability_policies`, `get_availability_policy_actions`, `preview_availability_policy` |
| Capacity and job limits | Read capacity, capacity caps, groups and date windows, replacement capacity days and job limits, and preview job limits | `read_capacity`, `get_capacity_cap_mode`, `get_capacity_count_caps`, `get_capacity_percentage_caps`, `list_capacity_business_unit_groups`, `list_capacity_job_type_groups`, `list_capacity_date_windows`, `list_replacement_capacity_days`, `get_job_limit_catalog`, `list_job_limits`, `preview_job_limits` |
| Campaigns | Read campaigns, their setup state, rules, rule types, triggers, ordering keys, disqualifying tags and customer exclusions | `list_campaigns`, `get_campaign`, `get_campaign_setup_state`, `list_campaign_rules`, `list_campaign_rule_types`, `list_campaign_triggers`, `list_campaign_ordering_keys`, `list_campaign_disqualifying_tags`, `list_campaign_customer_exclusions` |
| Google reviews | Read the Google review responder settings and review campaign activity | `get_google_review_responder_config`, `list_google_review_campaign_activity` |
| Maintenance | Read maintenance settings, coverage and waiting periods, and find uncovered recurring services | `get_maintenance_config`, `get_maintenance_coverage`, `get_maintenance_waiting_periods`, `list_uncovered_recurring_services` |
| Notifications | Read notification settings and rules, rule coverage, versions and vocabulary, and preview a rule | `get_notification_configuration`, `list_notification_rules`, `get_notification_rule`, `get_notification_rule_coverage`, `get_notification_rule_versions`, `get_notification_rule_vocabulary`, `preview_notification_rule` |
| On call | Read on-call rotations and who is on call | `list_on_call_rotations`, `who_is_on_call` |
| Organizations, conversations and search | List organizations, read job summary rules, search conversations, the search index and ServiceTitan IDs | `list_organizations`, `list_job_summary_rules`, `search_conversations`, `query_search_index`, `search_service_titan_ids` |

## Docs

- Website: https://upsmith.com
- Server URL: https://mcp.upsmith.ai/mcp

Logo is the UpSmith logo from the vendor's plugin submission.

## License

MIT
