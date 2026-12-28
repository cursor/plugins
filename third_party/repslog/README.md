# REPSLog

Cursor plugin that connects agents to [REPSLog](https://www.reps-log.com) through REPSLog's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

REPSLog helps real estate investors log and review their work hours for Real Estate Professional Status (REPS) and short-term rental material participation. Create, edit, and delete time logs; review totals by property, category, participant, and period; check hour-goal progress; and manage supporting attachments. The connector uses the same data and totals as the REPSLog app.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **REPSLog**.
3. Click **Install**, then complete the REPSLog sign-in prompt.

Or run `/add-plugin repslog` in chat.

## MCP

```json
{
  "mcpServers": {
    "repslog": {
      "type": "http",
      "url": "https://api.reps-log.com/api/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through REPSLog sign-in. REPSLog supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own REPSLog account. Each user can access only their own account. REPSLog Premium is needed.

## What agents can do

| Category | Tools |
| --- | --- |
| Time logs | `create_time_log`, `update_time_log`, `delete_time_log`, `list_time_logs` |
| Totals and goals | `get_hours_summary`, `get_breakdown`, `get_goal_progress`, `get_dashboard`, `get_stats` |
| Setup | `list_properties`, `list_categories`, `list_participants`, `whoami`, `get_user_settings` |

## Docs

- Website: https://www.reps-log.com
- Server URL: https://api.reps-log.com/api/mcp

Logo is the REPSLog logo from the vendor's plugin submission.

## License

MIT
