# ReelsBuilder

Cursor plugin that connects agents to [ReelsBuilder](https://reelsbuilder.ai) through ReelsBuilder's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Plan, make, schedule and measure short-form video from a chat. Check campaign pacing and winning topics, find posts worth boosting, turn long videos into clips, add captions, and publish to your connected social accounts. Anything that publishes or spends tokens shows a preview first.

## Install

In Cursor, open **Settings -> Plugins**, search for **ReelsBuilder**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin reelsbuilder`.

## MCP

```json
{
  "mcpServers": {
    "reelsbuilder": {
      "type": "http",
      "url": "https://reelsbuilder.ai/api/mcp"
    }
  }
}
```

ReelsBuilder supports OAuth 2.1 with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `build_topic_report` | build topic report |
| `compare_audience_demographics` | compare audience demographics |
| `compare_brand_positioning` | compare brand positioning |
| `create_custom_report` | create custom report |
| `find_brand_magic_arcs_and_whitespace` | find brand magic arcs and whitespace |
| `find_creators_by_audience` | find creators by audience |
| `get_affiliate_dashboard` | get affiliate dashboard |
| `get_audience_demographics` | get audience demographics |
| `get_audience_intelligence` | get audience intelligence |
| `get_brand_social_graph` | get brand social graph |
| `get_campaign_audience_profile` | get campaign audience profile |
| `get_campaign_brief` | get campaign brief |
| `get_campaign_order_status` | get campaign order status |
| `get_campaign_pacing` | get campaign pacing |
| `get_channel_posted_metrics` | get channel posted metrics |
| `get_client_nps_pulse` | get client nps pulse |
| `get_concierge_company_dossier` | get concierge company dossier |
| `get_concierge_guest_kit` | get concierge guest kit |
| `get_concierge_sales_prospects` | get concierge sales prospects |
| `get_creator_audience_profile` | get creator audience profile |
| `get_creator_content_coach` | get creator content coach |
| `get_credit_balance` | get credit balance |
| `get_daily_briefing` | get daily briefing |
| `get_demographic_coverage` | get demographic coverage |
| `get_editorial_web_ledger` | get editorial web ledger |
| `get_entity_amplification_brief` | get entity amplification brief |
| `get_my_creator_scorecard` | get my creator scorecard |
| `get_my_earnings` | get my earnings |
| `get_my_format_insights` | get my format insights |
| `get_my_post_performance` | get my post performance |
| `get_owned_channel_analytics` | get owned channel analytics |
| `get_posts_to_amplify` | get posts to amplify |
| `get_professional_audience_insights` | get professional audience insights |
| `get_share_of_voice` | get share of voice |
| `get_social_graph_insights` | get social graph insights |
| `get_social_graph_leads` | get social graph leads |
| `get_troubleshooting_help` | get troubleshooting help |
| `get_video_status` | get video status |
| `get_winning_topics` | get winning topics |
| `get_workspace_context` | get workspace context |
| `list_campaign_feedback` | list campaign feedback |
| `list_campaign_posts` | list campaign posts |
| `list_campaign_proof_links` | list campaign proof links |
| `list_campaigns` | list campaigns |
| `list_concierge_kits` | list concierge kits |
| `list_connected_social_accounts` | list connected social accounts |
| `list_my_videos` | list my videos |
| `list_open_campaigns` | list open campaigns |
| `list_post_schedules` | list post schedules |
| `report_mcp_feedback` | report mcp feedback |
| `send_campaign_feedback` | send campaign feedback |

## Docs

- Website: https://reelsbuilder.ai
- MCP Server: https://reelsbuilder.ai/api/mcp

Logo is the ReelsBuilder logo from the vendor's plugin submission.

## License

MIT
