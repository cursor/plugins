# Eclincher

Cursor plugin that connects agents to [Eclincher](https://www.eclincher.com) through Eclincher's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Eclincher connects Grok to your full social media stack: publishing, unified inbox, and analytics across all major networks, including Facebook, Instagram, LinkedIn, X, and YouTube. Ask Grok to draft and schedule posts, review inbox messages and comments, pull performance analytics, and summarize engagement across every brand or client account you manage, all from one conversation. Built for agencies and marketing teams running multiple brands. Sign-in uses secure OAuth 2.0 with your existing Eclincher account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Eclincher**.
3. Click **Install**, then complete the Eclincher sign-in prompt.

Or run `/add-plugin eclincher` in chat.

## MCP

```json
{
  "mcpServers": {
    "eclincher": {
      "type": "http",
      "url": "https://app.eclincher.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Eclincher sign-in at `app.eclincher.com`. Eclincher supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Eclincher account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `list_brands`, `create_brand`, `list_accounts`, `create_post`, `edit_post`, `get_scheduled_posts`, `get_post_status`, `receive_inbox_items`, `receive_inbox_tags`, `receive_inbox_roles`, `reply_to_inbox_item`, `like_inbox_item`, `unlike_inbox_item`, `follow_inbox_user`, `unfollow_inbox_user`, `retweet_x_post`, `mute_x_user`, `unmute_x_user`, `block_x_user`, `unblock_x_user`, `salesforce_inbox_openticket`, `zendesk_inbox_openticket`, `servicenow_inbox_openticket`, `update_inbox_items`, `complete_inbox_item`, `get_builtin_report`, `get_comparison_report`, `get_cross_channel_report`, `list_custom_reports`, `get_custom_report`, `list_competitor_reports`, `get_competitor_report`, `get_analytics_job_status` |

## Docs

- Website: https://www.eclincher.com
- Server URL: https://app.eclincher.com/mcp

Logo is the Eclincher logo from the vendor's plugin submission.

## License

MIT
