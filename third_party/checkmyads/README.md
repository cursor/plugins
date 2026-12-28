# CheckMyAds

Cursor plugin that connects agents to [CheckMyAds](https://checkmyads.ai) through CheckMyAds's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Audit Google Ads accounts, find wasted spend and make changes from chat. Pulls live data from your own accounts, and every change runs as a dry run you confirm before it goes live.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **CheckMyAds**.
3. Click **Install**, then complete the CheckMyAds sign-in prompt.

Or run `/add-plugin checkmyads` in chat.

## MCP

```json
{
  "mcpServers": {
    "checkmyads": {
      "type": "http",
      "url": "https://mcp.checkmyads.ai/google-ads"
    }
  }
}
```

Auth is OAuth with PKCE through CheckMyAds sign-in at `mcp.checkmyads.ai`. CheckMyAds supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own CheckMyAds account.

## What agents can do

| Category | Tools |
| --- | --- |
| Accounts and links | `list_accounts`, `set_account_ui_id`, `get_ads_ui_link` |
| Reporting and audits | `render_google_ads_performance`, `render_visual`, `run_gaql_query`, `describe_gaql_resource`, `audit_account`, `find_wasted_spend`, `pull_audit_dataset`, `analyze_search_terms`, `audit_destination_domains`, `audit_url_tracking` |
| Campaigns | `update_status`, `create_campaign`, `update_campaign`, `declare_eu_political_advertising`, `set_campaign_location_setting`, `manage_campaign_criteria`, `set_campaign_conversion_goals`, `set_campaign_asset_automation` |
| Ad groups and ads | `create_ad_group`, `update_ad_group`, `preview_rsa`, `create_search_campaign_ad_preview`, `create_rsa`, `create_rsa_batch`, `update_rsa_assets`, `update_ad_urls` |
| Keywords and exclusions | `add_negative_keywords`, `manage_keywords`, `manage_shared_negative_list`, `manage_negative_keywords`, `change_negative_keyword_match_type`, `generate_keyword_ideas`, `get_keyword_historical_metrics`, `manage_content_exclusions` |
| Assets | `add_sitelink_assets`, `add_callout_assets`, `add_campaign_assets`, `add_promotion_assets`, `update_promotion_asset`, `update_call_asset`, `manage_asset_links`, `update_asset_urls`, `upload_image_assets` |
| Performance Max | `list_pmax_assets`, `create_pmax_campaign`, `set_pmax_campaign_targeting`, `create_asset_group`, `upsert_asset_group_assets`, `set_asset_group_signals`, `list_asset_groups`, `remove_asset_group_signals`, `remove_asset_group_assets`, `update_asset_group`, `manage_listing_groups` |
| Demand Gen | `list_demand_gen`, `create_demand_gen_campaign`, `create_demand_gen_ad_group`, `create_demand_gen_ad`, `update_demand_gen_ad`, `update_demand_gen_ad_group` |
| Audiences | `create_custom_segment`, `create_website_visitor_list`, `list_audiences`, `upload_customer_match_list` |
| Conversions, labels, and tracking | `list_conversion_actions`, `update_conversion_action`, `create_conversion_action`, `list_labels`, `manage_labels`, `update_account_tracking` |

## Docs

- Website: https://checkmyads.ai
- Server URL: https://mcp.checkmyads.ai/google-ads

Logo is the CheckMyAds logo from the vendor's plugin submission.

## License

MIT
