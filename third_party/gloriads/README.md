# Gloriads

Cursor plugin that connects agents to [Gloriads](https://gloriads.com) through Gloriads's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about your Amazon Ads (Sponsored Products, Sponsored Brands, Sponsored Display and Streaming TV) across every marketplace: spend, sales, ACOS, campaigns, keywords, search terms and rules, with the same figures as your Gloriads dashboard. The agent can also prepare changes, such as bids, budgets, negative keywords, new campaigns or rules.

## Read first, changes only with your approval

- A new connection is **read-only**. The account owner switches it to read and write in Gloriads (**Settings → API**, or the **AI agents** page).
- A change is a **proposal**: the agent shows what it would do and why, and nothing reaches Amazon Ads until you approve it, in the chat or in Gloriads. You choose, per kind of change, where it is approved, and some kinds (archiving, account changes) are approved in Gloriads only.
- Every applied change is signed « By AI agent » in Gloriads' Activity and can be undone there.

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

Tools whose name starts with `propose_` create a proposal; nothing changes until it is approved.

| Category | Tools |
| --- | --- |
| Account and connection | `get_account`, `get_account_context`, `list_marketplaces`, `get_stream_status`, `list_notifications`, `mark_notifications_read`, `refresh_amazon_data`, `get_terms_status`, `create_terms_link` |
| Reports | `get_summary`, `get_timeline`, `get_products_report`, `get_campaigns_report`, `get_placements_report`, `get_impression_share`, `get_targets_report`, `get_search_terms_report`, `get_hourly_report`, `get_budget_insights`, `get_attribution_report`, `get_streaming_tv_report`, `get_shopper_journeys`, `list_client_reports`, `list_custom_reports`, `get_custom_report`, `request_custom_report`, `cancel_custom_report`, `propose_create_client_report`, `propose_update_client_report` |
| Analysis | `audit_account`, `find_wasted_spend`, `what_changed`, `explain_acos_change`, `get_keyword_bid_suggestions`, `get_product_recommendations`, `forecast_campaign_performance`, `deduplicate_reach_forecasts` |
| Campaigns, ad groups, ads and targets | `list_campaigns`, `list_ad_groups`, `list_targets`, `list_ads`, `list_portfolios`, `check_product_eligibility`, `get_ad_type_access`, `propose_state_change`, `propose_bid_change`, `propose_budget_change`, `propose_placement_change`, `propose_campaign_rename`, `propose_reach_change`, `propose_bids_within_limits`, `propose_add_negatives`, `propose_add_targets`, `propose_add_products`, `propose_switch_products`, `propose_fix_structure`, `propose_archive`, `propose_campaign_settings`, `propose_ad_group_rename`, `propose_add_ad_group`, `propose_add_sb_ad_group`, `propose_add_display_ad_group`, `propose_ad_rename`, `propose_portfolio`, `propose_portfolio_change`, `propose_keep_structure_clean` |
| Create and copy campaigns | `list_campaign_templates`, `get_campaign_template`, `propose_create_campaign_template`, `propose_update_campaign_template`, `propose_delete_campaign_template`, `propose_create_sp_campaign`, `propose_create_sb_campaign`, `propose_create_display_campaign`, `propose_create_streaming_tv_campaign`, `propose_bulk_launch_sp`, `propose_bulk_launch_sb_video`, `propose_apply_template`, `propose_copy_campaigns` |
| Products and labels | `list_labels`, `list_products`, `get_product_stock`, `propose_label`, `propose_label_change`, `propose_campaign_labels`, `propose_product_roles`, `propose_product_business` |
| Rules, strategies, dayparting and targets | `list_rules`, `get_rule_settings`, `get_rule`, `list_rule_runs`, `list_strategies`, `list_rule_templates`, `list_dayparting_schedules`, `propose_rule`, `propose_rule_edit`, `propose_rule_off`, `test_rule`, `get_rule_test`, `propose_strategy`, `propose_strategy_off`, `propose_dayparting_schedule`, `propose_dayparting_off`, `propose_target_acos` |
| Amazon Marketing Cloud and audiences | `list_amc_audiences`, `list_amc_workflows`, `get_amc_workflow`, `list_amc_tables`, `get_amc_table`, `get_amc_query_result`, `list_audiences`, `list_audience_categories`, `propose_amc_audience_boost`, `propose_amc_audience_targets`, `run_amc_query`, `propose_amc_workflow`, `propose_amc_workflow_delete`, `propose_create_audience`, `propose_audience_change`, `propose_archive_audience` |
| Keyword lists | `list_library_lists`, `get_never_negate_lists`, `get_library_list`, `propose_create_library_list`, `propose_edit_library_list`, `propose_add_never_negate` |
| Budgets, billing and offers | `list_budgets`, `list_invoices`, `list_billing_profiles`, `get_billing_alerts`, `list_amazon_ad_offers`, `list_amazon_ad_credits`, `propose_redeem_ad_offer`, `propose_monthly_budget` |
| Accounts, users and manager accounts | `list_test_accounts`, `list_amazon_users`, `get_amazon_user_permissions`, `list_amazon_invitations`, `list_manager_accounts`, `propose_advertiser_account_change`, `propose_create_advertiser_account`, `propose_test_account`, `propose_amazon_user_permissions`, `propose_amazon_invitation`, `propose_accept_amazon_invitation`, `propose_manager_account`, `propose_manager_link`, `propose_manager_unlink` |
| Amazon Live | `list_live_channels`, `list_live_broadcasts`, `get_live_broadcast_items`, `get_live_stream_details`, `propose_live_channel`, `propose_live_broadcast`, `propose_live_carousel`, `propose_live_promo_codes`, `propose_live_media` |
| Activity and Undo | `list_activity`, `get_activity`, `list_activity_lines`, `propose_undo_operation` |
| Proposals | `get_proposal`, `list_proposals`, `approve_proposal`, `cancel_proposal` |

## Docs

- Website: https://gloriads.com
- Server URL: https://gloriads.com/api/mcp
- Connecting an AI agent: https://gloriads.com/docs/ai-agents/overview

Logo is the Gloriads logo from the vendor's plugin submission.

## License

MIT
