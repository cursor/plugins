# Upload-Post

Cursor plugin that connects agents to [Upload-Post](https://www.upload-post.com) through Upload-Post's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Publish and schedule videos, photos, text, and documents to TikTok, Instagram, YouTube, LinkedIn, Facebook, X, Threads, Pinterest, Bluesky, Google Business, and more, manage the posting queue, reply to comments and DMs, set up Instagram comment-to-DM automations, and pull analytics — all from chat.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Upload-Post**.
3. Click **Install**, then complete the Upload-Post sign-in prompt.

Or run `/add-plugin upload-post` in chat.

## MCP

```json
{
  "mcpServers": {
    "upload-post": {
      "type": "http",
      "url": "https://mcp.upload-post.com/mcp"
    }
  }
}
```

Auth is OAuth. Cursor prompts for Upload-Post sign-in when the plugin connects — there is no client ID or API key to configure. Each user signs in with their own Upload-Post account.

## Before you connect

You need an Upload-Post account ([sign up](https://app.upload-post.com)). The Free plan needs no credit card but caps uploads per month and cannot publish to TikTok (Basic or higher). A new account has no profile and no connected social accounts: the agent calls `list_users` to see what is connected and, if a network is missing, `get_connect_link` returns a link where you connect it in the browser.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Publish | `upload_video`, `upload_photos`, `upload_text`, and `upload_document` publish now, at a `scheduledDate`, or into the next free queue slot, to one or many platforms at once; `create_media_upload` and `complete_media_upload` stage large local files |
| Status | `get_status` polls an async upload by `request_id`; `get_history` and `get_media` list past posts; `retry_post` resends only the platforms that failed |
| Schedule and queue | `list_scheduled`, `edit_scheduled`, and `cancel_scheduled` manage scheduled posts; `get_queue_settings`, `update_queue_settings`, and `preview_queue` manage the posting queue, and `get_best_times` returns each account's best hours to post |
| Accounts | `get_account_info`, `list_users`, `get_connect_link`, and `manage_profile` manage profiles and connected networks; `get_facebook_pages`, `get_linkedin_pages`, `get_pinterest_boards`, and `get_google_business_locations` pick the destination |
| Analytics | `get_analytics`, `get_post_analytics`, `get_total_impressions`, `get_platform_metrics`, and `get_audience` report reach, engagement, and followers per account and per post |
| Comments and DMs | `get_post_comments`, `reply_to_comment`, `create_comment`, `hide_comment`, and related tools moderate comments; `send_dm` and `list_dm_conversations` handle DMs; `start_autodm` and `create_autodm_rule` set up Instagram comment-to-DM funnels |
| Posts | `edit_post`, `unpublish_post`, `repost_post`, and `post_action` act on published posts |
| Platform tools | TikTok music and location search, YouTube playlists, comments, and live, Google Business reviews and location info, Pinterest boards, X lists, and Bluesky and Telegram management |
| Team and webhooks | `list_pending_approvals`, `approve_post`, and `reject_post` handle team approvals; webhook subscriptions and delivery logs |
| FFmpeg | `submit_ffmpeg_job` and `get_ffmpeg_job` run hosted FFmpeg jobs on your media before publishing |

The hosted runtime is the source of truth for tool names and schemas.

## Notes

- **Publishing is live to real social accounts.** Tools that publish or reach other people (uploads without a schedule, DMs, comment replies, `unpublish_post`) first return `confirmation_required` with a preview and only act when called again with `confirmed: true`. Scheduled and queued posts run straight away, since they can still be cancelled before they go out. Leave Cursor's tool-approval prompts on for write tools.
- Uploads are asynchronous: the agent polls `get_status` about every 10 seconds until the upload is `completed`, `failed`, or `retryable`.
- Each upload carries an idempotency key, so a call repeated after a timeout does not publish twice.

## Docs

- MCP integration guide: https://docs.upload-post.com/guides/mcp-server-integration
- API reference: https://docs.upload-post.com/
- Server URL: https://mcp.upload-post.com/mcp

Logo is Upload-Post's official mark.

## License

MIT
