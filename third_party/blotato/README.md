# Blotato

Cursor plugin that connects agents to [Blotato](https://www.blotato.com) through Blotato's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Blotato helps creators, marketers, and businesses manage their social media. In one conversation, organize a week of scheduled posts, coordinate publishing schedules across connected social accounts, and review publishing status.

Use Blotato to also manage audience engagement. Review engagement analytics, respond directly to comments and direct messages, and set up DM automations, all through your AI agent.

Supported platforms: X, Instagram, Facebook, LinkedIn, TikTok, YouTube, Threads, Pinterest, Bluesky, and Slack.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Blotato** and click Install.
3. Complete the Blotato sign-in prompt.

Or run `/add-plugin blotato`.

## MCP

```json
{
  "mcpServers": {
    "blotato": {
      "type": "http",
      "url": "https://mcp.blotato.com/mcp"
    }
  }
}
```

Blotato supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Posts | List, create, schedule and check the status of posts across connected social accounts; list and edit scheduled posts; see top posts and per-post analytics. | `blotato_list_posts`, `blotato_create_post`, `blotato_list_schedules`, `blotato_get_schedule`, `blotato_update_schedule`, `blotato_delete_schedule`, `blotato_get_post_status`, `blotato_get_post_analytics`, `blotato_list_top_posts` |
| Accounts | List connected social accounts and Pinterest boards, and read your profile and credit balance. | `blotato_list_accounts`, `blotato_list_pinterest_boards`, `blotato_get_user`, `blotato_get_credits` |
| Engagement | Read and reply to comments, and read and send direct messages. | `blotato_list_comments`, `blotato_get_comment`, `blotato_post_comment`, `blotato_list_conversations`, `blotato_get_conversation`, `blotato_list_messages`, `blotato_get_message`, `blotato_send_message` |
| DM automations | List, create, edit, turn on or off, and delete DM automations. | `blotato_list_automations`, `blotato_create_automation`, `blotato_update_automation`, `blotato_update_automation_trigger`, `blotato_delete_automation` |
| Content | Create designs from templates, upload media, and pull content from a URL or text to use in posts. | `blotato_list_design_templates`, `blotato_create_design`, `blotato_get_design_status`, `blotato_create_presigned_upload_url`, `blotato_upload_media`, `blotato_create_source`, `blotato_get_source_status` |

## Docs

- Website: https://www.blotato.com
- Server URL: https://mcp.blotato.com/mcp

Logo is the Blotato logo from the vendor's plugin submission.

## License

MIT
