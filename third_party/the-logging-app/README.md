# The Logging App

Cursor plugin that connects agents to [The Logging App](https://thelogging.app/) through The Logging App's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

The Logging App keeps your food log, weight, exercise, nutrition goals, saved meals, checklists and notes, and lets your assistant do the logging. Describe a meal or send a photo, and it estimates the nutrition and logs it. Then ask about your history in plain words: what you averaged this week, how your eating has changed over six months, or how often you've had pizza this year. Everything is also on the website, where you can see it, change it, download it or delete it.

## Install

Open Cursor Settings -> Plugins, search for **The Logging App**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin the-logging-app`.

## MCP

```json
{
  "mcpServers": {
    "the-logging-app": {
      "type": "http",
      "url": "https://thelogging.app/mcp"
    }
  }
}
```

The Logging App supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

### Food & Nutrition Logs

| Tool | Description |
| --- | --- |
| `get_food_log` | Get food log entries for a date or range. |
| `get_food_log_days` | Get daily food log summaries. |
| `get_food_log_weekdays` | Get food log patterns by weekday. |
| `search_food_log` | Search past food log entries. |
| `save_food_log` | Save or update food log entries. |
| `get_averages` | Get nutrition averages over a period. |
| `get_meal` | Get a saved meal. |
| `get_meals` | List saved meals. |
| `save_meals` | Save or update saved meals. |

### Weight, Exercise & Goals

| Tool | Description |
| --- | --- |
| `get_weights` | Get weight log entries. |
| `save_weights` | Save weight log entries. |
| `get_exercise_log` | Get exercise log entries. |
| `save_exercise_log` | Save exercise log entries. |
| `get_goals` | Get nutrition and health goals. |
| `save_goals` | Save nutrition and health goals. |

### Checklists, Notes & Account

| Tool | Description |
| --- | --- |
| `get_checklist` | Get a specific checklist. |
| `get_checklists` | List checklists. |
| `save_checklists` | Save or update checklists. |
| `change_checklist_items` | Update items in a checklist. |
| `get_notes` | Get notes. |
| `save_notes` | Save notes. |
| `get_account` | Get account details. |
| `get_settings` | Get account settings. |

## Docs

- Website: https://thelogging.app/
- MCP server: `https://thelogging.app/mcp`

Logo is the The Logging App logo from the vendor's plugin submission.

## License

MIT
