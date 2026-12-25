# Goony

Cursor plugin that connects agents to [Goony](https://goonyai.com) through Goony's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Goony schedules tasks around your calendar. Ask Grok Bot to find free time, plan work before a deadline, or move a session when your plans change.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Goony**.
3. Click **Install**, then complete the Goony sign-in prompt.

Or run `/add-plugin goony` in chat.

## MCP

```json
{
  "mcpServers": {
    "goony": {
      "type": "http",
      "url": "https://goonyai.com/mcp"
    }
  }
}
```

Goony supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Goony account.

## What agents can do

| Category | Tools |
| --- | --- |
| Plan & Context | `get_context`, `get_plan`, `get_changes`, `explain_block`, `export_planner`, `get_calendar_link` |
| Tasks | `find_items`, `list_tasks`, `add_tasks`, `update_task`, `delete_task`, `complete` |
| Reminders | `list_reminders`, `add_reminders`, `complete_reminder` |
| Events & Blocks | `add_fixed_events`, `update_fixed_event`, `move_block`, `pin_block`, `skip_block`, `undo` |
| Settings & Feedback | `manage_categories`, `update_settings`, `send_feedback` |

## Docs

- Website: https://goonyai.com
- Server URL: https://goonyai.com/mcp

Logo is the Goony logo from the vendor's plugin submission.

## License

MIT
