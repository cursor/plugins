# Befit

Cursor plugin that connects agents to [Befit](https://appbefit.com) through Befit's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create personalized workouts and training plans, save them to the Befit app, and ask about your training history, progress, personal records and weekly muscle volume. Requires a Befit account.

## Install

In Cursor, open **Settings -> Plugins**, search for **Befit**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin befit`.

## MCP

```json
{
  "mcpServers": {
    "befit": {
      "type": "http",
      "url": "https://mcp.appbefit.com/mcp"
    }
  }
}
```

Befit supports OAuth 2.0 with PKCE and dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Area | Tools |
| --- | --- |
| Befit | `create_custom_exercise`, `create_fast_workout`, `get_body_measures`, `get_current_plan`, `get_exercise_details`, `get_exercise_progress`, `get_personal_records`, `get_profile_summary`, `get_training_options`, `get_weekly_muscle_volume`, `get_workout_history`, `import_workout`, `list_saved_workouts`, `preview_plan`, `replace_plan`, `save_workout`, `search_exercises`, `show_exercises`, `update_saved_workout` |

## Docs

- Website: https://appbefit.com
- MCP server: https://mcp.appbefit.com/mcp

Logo is the Befit logo from the vendor's plugin submission.

## License

MIT
