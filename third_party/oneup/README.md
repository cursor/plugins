# OneUp

Cursor plugin that connects agents to [OneUp](https://www.oneupapp.io) through OneUp's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

OneUp is a social media scheduling tool.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **OneUp**.
3. Click **Install**, then complete the OneUp sign-in prompt.

Or run `/add-plugin oneup` in chat.

## MCP

```json
{
  "mcpServers": {
    "oneup": {
      "type": "http",
      "url": "https://feed.oneupapp.io/mcp/oneup"
    }
  }
}
```

Auth is OAuth with PKCE through OneUp sign-in at `feed.oneupapp.io`. OneUp supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own OneUp account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `list-categories-tool`, `list-social-accounts-tool`, `list-category-accounts-tool`, `fetch-pinterest-boards-tool`, `fetch-discord-channels-tool`, `fetch-you-tube-playlists-tool`, `get-tiktok-trending-sound-tool`, `get-instagram-trending-sound-tool`, `schedule-text-post-tool`, `schedule-image-post-tool`, `schedule-video-post-tool`, `get-scheduled-posts-tool`, `get-scheduled-posts-by-id-tool`, `get_published_posts`, `get-failed-posts-tool`, `get-draft-posts-tool`, `delete-scheduled-post-tool`, `delete-failed-post-tool`, `edit-post-tool`, `reschedule-failed-post-tool`, `fetch-top-comments-tool`, `fetch-comment-replies-tool`, `reply-to-post-tool`, `reply-to-comment-tool`, `delete-comment-tool`, `force-refresh-comments-tool`, `fetch-conversations-tool`, `fetch-conversation-messages-tool`, `fetch-whats-app-accounts-tool`, `fetch-whats-app-contacts-tool`, `fetch-whats-app-templates-tool`, `create-whats-app-conversation-tool`, `force-refresh-conversations-tool`, `load-more-conversations-tool`, `send-message-tool`, `mark-conversation-read-tool`, `update-conversation-status-tool`, `force-refresh-analytics-tool`, `get-facebook-overview-tool`, `get-facebook-posts-tool`, `get-facebook-reels-tool`, `get-facebook-stories-tool`, `get-facebook-demographics-tool`, `get-instagram-overview-tool`, `get-instagram-posts-tool`, `get-instagram-stories-tool`, `get-instagram-demographics-tool`, `get-linked-in-overview-tool`, `get-linked-in-posts-tool`, `get-gbp-overview-tool`, `get-gbp-posts-tool`, `get-gbp-reviews-tool`, `get-meta-ads-overview-tool`, `get-meta-ads-campaigns-tool`, `get-meta-ads-ad-sets-tool`, `get-meta-ads-ads-tool`, `get-tiktok-overview-tool`, `get-tiktok-posts-tool`, `get-tiktok-demographics-tool`, `get-youtube-overview-tool`, `get-youtube-posts-tool`, `get-youtube-demographics-tool`, `get-snapchat-overview-tool`, `get-snapchat-posts-tool`, `get-pinterest-overview-tool`, `get-pinterest-posts-tool`, `get-reddit-overview-tool`, `get-reddit-posts-tool`, `get-threads-overview-tool`, `get-threads-posts-tool`, `get-bluesky-overview-tool`, `get-bluesky-posts-tool` |

## Docs

- Website: https://www.oneupapp.io
- Server URL: https://feed.oneupapp.io/mcp/oneup

Logo is the OneUp logo from the vendor's plugin submission.

## License

MIT
