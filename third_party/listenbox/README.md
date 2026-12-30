# Listenbox

Cursor plugin that connects agents to [Listenbox](https://listenbox.app) through Listenbox's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Turn a YouTube channel or playlist into a podcast for Apple Podcasts and Spotify with automatic new episodes, RSS feed management, podcast and episode editing, download analytics, RSS imports, and team management.

## Install

Open Cursor Settings -> Plugins, search for **Listenbox**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin listenbox
```

## MCP

```json
{
  "mcpServers": {
    "listenbox": {
      "type": "http",
      "url": "https://mcp.listenbox.app/mcp"
    }
  }
}
```

Listenbox supports dynamic client registration (OAuth 2.1), so there is no client ID or API key to configure. Each person signs in with their own Listenbox account.

## What agents can do

| Tool | Description |
| --- | --- |
| `auth_status` | Check the current Listenbox sign-in. |
| `youtube_podcast_preview` | Preview a YouTube channel or playlist as a podcast. |
| `youtube_podcast_create` | Create a podcast from a YouTube channel or playlist. |
| `shows_list` | List podcasts. |
| `shows_create` | Create an audio or video podcast. |
| `shows_update` | Edit a podcast's details. |
| `shows_delete` | Delete a podcast. |
| `shows_deletion_status` | Check the progress of a podcast deletion. |
| `shows_status` | Check how a podcast is coming along. |
| `shows_analytics` | Read downloads, listeners, top episodes, countries, and listening apps. |
| `episodes_list` | List episodes with their publication and processing state. |
| `episodes_update` | Edit an episode's details. |
| `episodes_delete` | Delete an episode. |
| `episodes_deletion_status` | Check the progress of an episode deletion. |
| `episodes_order_get` | Read the order of published episodes. |
| `episodes_order_set` | Change the order of published episodes. |
| `episodes_upload_link` | Get an upload link for a new episode recording. |
| `imports_rss_start` | Import a podcast from its RSS feed. |
| `imports_rss_status` | Check the progress of an RSS import. |
| `teams_list` | List teams. |
| `team_members_list` | List team members. |
| `team_members_invite` | Invite someone to a team. |
| `team_members_set_role` | Change a team member's role. |
| `team_members_remove` | Remove a team member. |
| `team_invitations_set_role` | Change the role on a pending team invitation. |
| `team_invitations_remove` | Remove a pending team invitation. |
| `show_members_list` | List podcast members. |
| `show_members_invite` | Invite someone to a podcast. |
| `show_members_set_role` | Change a podcast member's role. |
| `show_members_remove` | Remove a podcast member. |
| `show_invitations_set_role` | Change the role on a pending podcast invitation. |
| `show_invitations_remove` | Remove a pending podcast invitation. |

## Docs

- Website: https://listenbox.app
- MCP server: https://mcp.listenbox.app/mcp

Logo is the Listenbox logo from the vendor's plugin submission.

## License

MIT
