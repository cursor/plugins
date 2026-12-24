# CS2 Pulse

Cursor plugin that connects agents to [CS2 Pulse](https://cs2.goatwatch.media) through CS2 Pulse's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Review your Counter-Strike 2 matches, find practice scenarios for your map and role, and save goals for the next game.

## Install

In Cursor, open **Settings -> Plugins**, search for **CS2 Pulse**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin cs2-pulse
```

## MCP

```json
{
  "mcpServers": {
    "cs2-pulse": {
      "type": "http",
      "url": "https://cs2.goatwatch.media/mcp"
    }
  }
}
```

CS2 Pulse supports OAuth 2.0 with dynamic client registration (plus a read-only sample mode), so there is no client ID or API key to configure. Each person signs in with their own CS2 Pulse account.

## What agents can do

| Tool |
| --- |
| `get_team_progress` |
| `get_match_analytics` |
| `get_match_detail` |
| `get_match_facts` |
| `get_my_profile` |
| `get_review_sources` |
| `get_warmup` |
| `list_calendar_events` |
| `list_playbooks` |
| `list_scenarios` |
| `list_tasks` |
| `list_team_playbook_bundles` |
| `prepare_demo_review` |

## Docs

- Website: https://cs2.goatwatch.media
- MCP Server: https://cs2.goatwatch.media/mcp

Logo is the CS2 Pulse logo from the vendor's plugin submission.

## License

MIT
