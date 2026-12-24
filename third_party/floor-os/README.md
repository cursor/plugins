# Floor OS

Cursor plugin that connects agents to [Floor OS](https://floorosapp.com) through Floor OS's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Your own training in your assistant. Read your workout log, plan, lifts and weekly load; log a result, plan a workout or note a lift. Your account only, sign in with Google, nothing is ever deleted. Never Strava, Whoop or Garmin data.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Floor OS**.
3. Click **Install**, then complete the Floor OS sign-in prompt.

Or run `/add-plugin floor-os` in chat.

## MCP

```json
{
  "mcpServers": {
    "floor-os": {
      "type": "http",
      "url": "https://floorosapp.com/api/mcp"
    }
  }
}
```

Floor OS supports dynamic client registration over OAuth, so there is no client ID or API key to configure. Each person signs in with their own Google account.

## What agents can do

| Category | Tools |
| --- | --- |
| Training log and plan | `get_log`, `get_plan`, `get_workouts`, `get_week`, `get_summary`, `preview_day` |
| Effort and coaching | `get_effort`, `get_take` |
| Lifts and body | `get_lifts`, `get_plates`, `get_body_weight` |
| Library | `search_library` |
| Groups and bookings | `get_groups`, `get_group_messages`, `get_bookings` |
| Account and sync | `get_settings`, `get_sync_status`, `get_recording_proof` |

## Docs

- Website: https://floorosapp.com
- Server URL: https://floorosapp.com/api/mcp

Logo is the Floor OS logo from the vendor's plugin submission.

## License

MIT
