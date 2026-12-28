# Publer

Cursor plugin that connects agents to [Publer](https://publer.com), the social media management and scheduling tool by Kalemi, through Publer's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create, schedule, and publish posts; manage drafts, ideas, labels, and the media library; review post, hashtag, member, and competitor analytics; export reports; and generate campaign plans for the social accounts connected to the signed-in Publer workspace. Publer supports Instagram, Facebook, LinkedIn, TikTok, X, Threads, Pinterest, YouTube, Google Business, Bluesky, Mastodon, Telegram, and WordPress.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Publer**.
3. Click **Install**, then complete the Publer sign-in prompt and approve access to your workspace.

Or run `/add-plugin publer` in chat.

In Grok Bot, open **Settings → Plugins**, install **Publer**, and complete the same Publer sign-in.

## MCP

```json
{
  "mcpServers": {
    "publer": {
      "type": "http",
      "url": "https://mcp.publer.com",
      "placement": "server"
    }
  }
}
```

The server answers MCP requests at the root path of `https://mcp.publer.com` (there is no `/mcp` suffix). Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against Publer's authorization server at `app.publer.com`. Cursor registers itself and prompts for Publer sign-in when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own Publer account, and the connection has the same access as that user in the workspace.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. Publer's registration endpoint accepts loopback and `www.cursor.com` https callbacks but rejects custom-scheme URIs.

## Before you connect

You need a Publer account on the **Business** or **Enterprise** plan; Publer's MCP is not available on lower plans. What the agent can read and change follows your Publer user's role in each workspace, and some actions (for example renaming labels, or editing and rescheduling posts another member created) are limited to the member who created the item or to workspace admins and owners.

Publer also offers an API-key connection for clients without OAuth. This plugin uses OAuth, so no API key is needed.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| User, workspaces & accounts | `get_publer_user`, `list_publer_workspaces`, `list_publer_accounts`, `lookup_publer_accounts` | `select_publer_workspace`, `change_publer_workspace`, `select_publer_account` (session scope only) |
| Posts, drafts & ideas | `list_publer_posts`, `list_publer_drafts`, `list_publer_ideas`, `get_recent_posts`, `lookup_publer_posts`, `select_publer_posts` | `submit_publer_posts`, `create_publer_post_from_file`, `create_publer_photo_draft`, `create_publer_ideas`, `publish_publer_draft`, `update_publer_post`, `reschedule_publer_post`, `change_publer_post_state`, `delete_publer_posts`, `confirm_delete_publer_posts` |
| Labels | `list_publer_labels` | `update_publer_label`, `delete_publer_label`, `confirm_delete_publer_label` |
| Media library | `list_publer_media`, `lookup_publer_media`, `list_media_options`, `select_publer_media` | `upload_publer_media`, `upload_publer_media_from_url`, `upload_publer_chat_media`, `label_publer_media` |
| Analytics | `get_post_insights`, `get_hashtag_insights`, `get_hashtag_performing_posts`, `get_best_times_to_post`, `list_analytics_charts`, `get_analytics_chart_data`, `get_members_analytics`, `analyze_recent_performance` | `export_publer_analytics` |
| Competitors & planning | `list_competitors`, `get_competitors_analytics`, `generate_campaign_plan` | — |
| Jobs, docs & help | `get_publer_job_status`, `search_publer_docs`, `read_publer_docs_page`, `search_publer_help`, `read_publer_help_article` | — |
| Interactive cards | `load_publer_card_state` | `save_publer_card_state` |

Publer's server advertised 54 tools at the time of writing. The hosted server is the source of truth for tool names and schemas. Call `get_publer_user` as a read-only smoke test after connecting; it returns the name and plan of the Publer user for the connection.

## Notes

- `submit_publer_posts` with `when: "now"`, `publish_publer_draft`, and `change_publer_post_state` to `scheduled` post real content to your connected social accounts. Publer's tool descriptions tell the agent to get your explicit confirmation first; review the caption, accounts, media, and time before approving. Drafts (`when: "draft"`, the default) are safe to create and review in Publer.
- `delete_publer_posts` and `delete_publer_label` only preview a deletion; `confirm_delete_publer_posts` and `confirm_delete_publer_label` delete permanently and cannot be undone. Deleting a label removes it from every post, file, and schedule slot that carries it.
- A workspace is selected per conversation. If you have several workspaces, Publer asks the agent to pick one before other tools run; use `change_publer_workspace` to switch.
- Several tools (`select_*`, `*_card_state`, `upload_publer_chat_media`, `create_publer_post_from_file`) are built for clients that render Publer's interactive cards and chat attachments. In Cursor, prefer the `lookup_*` and `list_*` tools and pass account, post, and media references explicitly.
- Publer's authorization server does not issue refresh tokens, so you may be asked to sign in to Publer again when the access token expires.
- Revoke access by disconnecting the plugin in Cursor, or from **Settings → AI & Automations → MCP** in Publer.

## Docs

- How to set up and use Publer's MCP server: https://publer.com/help/en/article/how-to-set-up-and-use-publers-mcp-server-14orlq0/
- Meet Publer MCP: https://publer.com/blog/publer-mcp/
- Publer API docs: https://publer.com/docs
- Server URL: https://mcp.publer.com

Logo is Publer's official app icon, the `android-chrome` favicon published on cdn.publer.com.

## License

MIT
