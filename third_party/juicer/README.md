# Juicer

Cursor plugin that connects agents to [Juicer](https://www.juicer.io) through Juicer's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Juicer is a social media feed and publishing service. The agent can find posts for a keyword, hashtag or handle across Reddit, X, Instagram, TikTok, YouTube, LinkedIn, Facebook, Bluesky and more in one call. It can create social feeds, add sources, moderate posts, read feed analytics and return the embed code for your website. It can also schedule and manage posts on your connected social channels.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Juicer**.
3. Click **Install**, then complete the Juicer sign-in prompt.

Or run `/add-plugin juicer` in chat.

## MCP

```json
{
  "mcpServers": {
    "juicer": {
      "type": "http",
      "url": "https://api.juicer.io/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Juicer sign-in at `juicer.io`. Juicer supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Juicer account. A Juicer account is needed.

## What agents can do

| Category | Tools |
| --- | --- |
| Account and users | `get_account`, `list_platforms`, `list_users`, `create_user`, `delete_user`, `assign_user_feed`, `unassign_user_feed` |
| Feeds and sources | `list_feeds`, `get_feed`, `create_feed`, `update_feed`, `delete_feed`, `get_feed_embed`, `get_feed_analytics`, `list_sources`, `create_source`, `delete_source` |
| Feed posts and moderation | `list_feed_posts`, `get_feed_post`, `moderate_post`, `bulk_moderate_posts`, `approve_post`, `reject_post`, `pin_post`, `unpin_post`, `delete_post`, `bulk_approve_posts`, `bulk_reject_posts`, `bulk_soft_delete_posts`, `bulk_hard_delete_posts` |
| Social search | `search_posts`, `get_data_posts`, `get_data_profiles` |
| Social accounts | `list_social_accounts`, `get_social_account_status`, `create_social_account_connect_url`, `delete_social_account` |
| Publishing | `list_publishing_channels`, `create_publishing_channel_connect_url`, `delete_publishing_channel`, `create_publishing_post`, `list_publishing_posts`, `get_publishing_post`, `reschedule_publishing_post`, `delete_publishing_post`, `retry_publishing_post`, `get_publishing_post_analytics` |
| Webhooks | `list_webhooks`, `create_webhook`, `update_webhook`, `delete_webhook`, `test_webhook` |

## Docs

- Website: https://www.juicer.io
- Server URL: https://api.juicer.io/mcp

Logo is the Juicer logo from the vendor's plugin submission.

## License

MIT
