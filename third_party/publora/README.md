# Publora

Cursor plugin that connects agents to [Publora](https://publora.com) through Publora's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Publora lets the agent draft, schedule and publish social media posts on LinkedIn, X, Instagram, Threads, TikTok, YouTube, Facebook, Bluesky, Mastodon and Telegram. Users connect their Publora account without an API key. There is a free plan.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Publora**.
3. Click **Install**, then complete the Publora sign-in prompt.

Or run `/add-plugin publora` in chat.

## MCP

```json
{
  "mcpServers": {
    "publora": {
      "type": "http",
      "url": "https://mcp.publora.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Publora sign-in at `mcp.publora.com`. Publora supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Publora account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account and workspaces | `account_context`, `company_list_contexts`, `company_get_workspace_context`, `company_create_workspace`, `company_rename_workspace`, `company_archive_workspace`, `company_get_ownership`, `company_transfer_ownership`, `company_list_audit_log` |
| Team | `company_list_team`, `company_list_workspace_members`, `company_invite_member`, `company_accept_invitation`, `company_resend_invitation`, `company_revoke_invitation`, `company_set_workspace_grant`, `company_offboard_member` |
| Channels | `list_connections`, `company_get_platforms`, `company_list_channels`, `company_get_connection_link`, `company_generate_connection_link`, `company_rotate_connection_link`, `company_revoke_connection_link`, `company_disconnect_channel`, `company_get_tiktok_creator_info` |
| Workspace posts and media | `company_list_posts`, `company_get_post_summary`, `company_get_calendar`, `company_get_post`, `company_list_post_media`, `company_create_post`, `company_update_post`, `company_schedule_post`, `company_reschedule_post`, `company_unschedule_post`, `company_delete_post`, `company_recover_post`, `company_reserve_media`, `company_complete_media`, `company_delete_media` |
| Approvals | `company_get_post_approval`, `company_request_post_approval`, `company_cancel_post_approval`, `company_retry_approval_notification` |
| Webhooks | `company_list_webhooks`, `company_create_webhook`, `company_update_webhook`, `company_delete_webhook`, `company_regenerate_webhook_secret` |
| Posts and media | `list_posts`, `create_post`, `get_post`, `update_post`, `delete_post`, `attach_media`, `get_upload_url`, `complete_media`, `delete_media`, `prune_media_reference` |
| Stats | `post_stats`, `profile_stats` |
| LinkedIn | `company_list_linkedin_page_posts`, `company_get_linkedin_page_posts_batch`, `company_list_linkedin_page_post_comments`, `company_list_linkedin_page_post_reactions`, `linkedin_create_reaction`, `linkedin_delete_reaction`, `linkedin_create_comment`, `linkedin_delete_comment`, `linkedin_create_reshare`, `linkedin_list_mentionables`, `linkedin_company_lookup` |

## Docs

- Website: https://publora.com
- Server URL: https://mcp.publora.com/mcp

Logo is the Publora logo from the vendor's plugin submission.

## License

MIT
