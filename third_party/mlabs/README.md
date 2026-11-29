# mLabs

Cursor plugin that connects agents to [mLabs](https://www.mlabs.com.br), the Brazilian social media management platform, through mLabs' official remote [Model Context Protocol](https://modelcontextprotocol.io/) server (mLabs MCP, in beta).

See and schedule posts in the Calendar, edit captions and times, manage drafts and approval links; track, approve, and request changes on Workflow requests; read published-post performance, Analytics reports and dashboards, and competitor analyses; and work with mLabs Chat conversations, comments, and automations in the signed-in mLabs account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **mLabs**.
3. Click **Install**, then complete the mLabs sign-in prompt, choose the read or write permissions you want to grant, and authorize access.

Or run `/add-plugin mlabs` in chat.

In Grok Bot, open **Settings → Plugins**, install **mLabs**, and complete the same mLabs sign-in.

## MCP

```json
{
  "mcpServers": {
    "mlabs": {
      "type": "http",
      "url": "https://mcp.mlabs.io/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against mLabs' authorization server at `mcp.mlabs.io`. Cursor registers itself and prompts for mLabs sign-in when the plugin connects, so there is no API key or client ID to configure. The server offers the `read` and `write` scopes, and you pick which to grant on the consent screen. Each user signs in with their own mLabs account, and the connection has at most that user's access to profiles, channels, and products.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. mLabs' registration endpoint accepts localhost and https Cursor callbacks and rejects custom-scheme URIs.

mLabs also accepts a manually created MCP token via an `Authorization: Bearer` header (**Account → API / MCP Server → New token** in mLabs) for clients that cannot do OAuth. Cursor supports OAuth, so you do not need a token; mLabs notes that Workflow tools need a user session and may not be available over a token.

## Before you connect

You need an mLabs account with MCP access enabled. The tools and data the agent sees follow your mLabs user's permissions, the products on the account (Calendar, Workflow, Analytics, Chat), and the social networks connected to each profile. mLabs supports Instagram, Facebook, YouTube, TikTok, LinkedIn, Pinterest, X, Threads, and Google Business Profile for publishing, plus ads and analytics integrations (Meta Ads, Google Ads, LinkedIn Ads, TikTok Ads, RD Station, Google Analytics 4) for reports.

The `read` scope allows lookups; `write` adds create, edit, and delete actions, still limited by your mLabs permissions. Grant only what you need.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Account & profiles | `get_account_settings`, `list_profiles`, `get_profile`, `list_profile_groups`, `list_product_updates` | `create_profile_group`, `rename_profile` |
| Channels | `list_channels`, `get_channel`, `list_metrics` | — |
| Posts & scheduling | `list_scheduled_posts`, `list_posts_by_date`, `get_post`, `get_post_limits`, `get_post_notifications`, `list_deleted_posts`, `get_media_upload` | `create_post`, `update_post`, `toggle_post_status`, `delete_post`, `delete_published_post`, `bulk_delete_posts`, `restore_posts`, `create_post_approval_link`, `prepare_media_upload`, `upload_media`, `attach_media` |
| Publishing options | `search_instagram_audio`, `search_tiktok_music`, `list_pinterest_boards`, `list_catalog_products`, `search_locations`, `get_default_location`, `search_social_users`, `get_twitter_credits` | — |
| Workflow | `list_workflows`, `get_workflow`, `get_workflow_historic`, `get_workflow_options`, `get_workflow_productivity_summary`, `get_workflow_volume_by_day`, `get_workflow_productivity_by_collaborator` | `create_workflow`, `edit_workflow`, `update_workflow_status`, `send_workflow_to_approval`, `approve_workflow`, `request_workflow_adjustment`, `create_workflow_approval_link` |
| Performance | `list_published_posts`, `list_published_reels`, `list_published_stories`, `get_page_data`, `get_aggregated_metrics`, `get_cross_channel_summary`, `compare_metrics`, `get_follower_growth`, `get_ranking_posts`, `get_best_posting_times`, `get_posts_by_day_and_time`, `get_post_info`, `get_market_comparison`, `get_instagram_competitor_metrics` | — |
| Reports & dashboards | `list_reports`, `get_report`, `list_dashboards`, `get_dashboard`, `list_clients`, `list_templates`, `get_report_schedule`, `list_schedule_logs`, `list_brand_groups`, `get_brand_group`, `list_group_reports`, `get_group_report` | `create_report`, `update_report_period`, `duplicate_report`, `create_dashboard`, `duplicate_dashboard`, `create_report_schedule`, `delete_report_schedule`, `create_group_report` |
| Report insights | `get_performance_summary`, `compare_periods`, `get_top_content`, `get_channel_breakdown`, `get_audience_insights` | — |
| Competitors | `list_competitors`, `list_competitor_analyses`, `get_competitor_analysis` | `create_competitor`, `delete_competitor` |
| Chat & automations | `list_flows`, `get_flow`, `get_custom_flow`, `get_flow_builder_options`, `list_channel_media`, `list_chats`, `list_chat_messages`, `list_chat_posts`, `list_chat_post_comments`, `list_chat_mentions`, `list_contacts` | `create_flow`, `create_custom_flow`, `update_custom_flow`, `delete_flow`, `send_chat_message`, `reply_chat_post_comment`, `reply_chat_mention`, `create_contact`, `import_contacts` |
| Saved prompts | `list_saved_prompts`, `get_saved_prompt` | — |

mLabs' public catalog lists 116 tools in 11 areas at the time of writing, plus five built-in prompt templates (`monthly_performance_report`, `content_calendar_review`, `social_media_audit`, `competitor_analysis`, `engagement_optimization`) and read-only `mlabs://` resources for account settings, profiles, channels, scheduled posts, and channel metrics. The hosted server is the source of truth for tool names and schemas; see the [tool catalog](https://mcp.mlabs.io/en/#tools) for the current list. Call `list_profiles` as a read-only smoke test after connecting.

## Notes

- Start with `list_profiles`; most tools take a profile and a channel, and the agent should confirm which profile to use before changing anything when the account has more than one.
- Drafts, scheduled posts, and approvals are different states. Ask for "do not schedule or publish" explicitly when you want a draft, and check the returned state. Scheduler approval and Workflow approval are separate flows; an item in approval is not a published post.
- `delete_post`, `delete_published_post`, `bulk_delete_posts`, and `delete_flow` change live data; `restore_posts` only covers posts the Calendar still lists as deleted. Posting on X consumes the account's X publishing credits.
- After a timeout or uncertain result from a write, read the item back before retrying; do not repeat a create to find out whether it happened.
- Media must finish uploading (`prepare_media_upload`, `upload_media`, `get_media_upload`) before `attach_media` or `create_post` can use it. Formats and limits depend on the operation and the social network.
- Rate limits are 60 read and 20 write requests per minute per connection.
- Revoke access by disconnecting the plugin in Cursor. Tokens created manually in mLabs are revoked in the account's MCP settings.

## Docs

- mLabs MCP overview (English): https://mcp.mlabs.io/en/
- Documentation (Portuguese): https://mcp.mlabs.io/docs
- Help Center: https://ajuda.mlabs.com.br/pt-BR
- Privacy policy: https://www.mlabs.com.br/politica-de-privacidade
- Server URL: https://mcp.mlabs.io/mcp

Logo is mLabs' official app icon, the icon published on the Google Play store.

## License

MIT
