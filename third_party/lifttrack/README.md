# LiftTrack

Cursor plugin that connects agents to [LiftTrack](https://lifttrackapp.com) through LiftTrack's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Reads your LiftTrack strength training history, workouts and schedule, and builds workouts from it that you can follow on your phone or Garmin watch. Requires a LiftTrack account.

## Install

Open Cursor Settings -> Plugins, search for **LiftTrack**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin lifttrack`.

## MCP

```json
{
  "mcpServers": {
    "lifttrack": {
      "type": "http",
      "url": "https://mcp.lifttrackapp.com/"
    }
  }
}
```

LiftTrack supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own LiftTrack account.

## What agents can do

| Tool |
| --- |
| `create_workout` |
| `delete_workout` |
| `get_activities` |
| `get_activity_detail` |
| `get_coach_profile` |
| `get_exercise_history` |
| `get_folders` |
| `get_help_article` |
| `get_program_detail` |
| `get_programs` |
| `get_schedule` |
| `get_training_maxes` |
| `get_user_settings` |
| `get_weekly_training_status` |
| `get_workout_detail` |
| `get_workout_templates` |
| `schedule_run` |
| `schedule_workout` |
| `search_exercises` |
| `search_help_center` |
| `set_training_max` |
| `unschedule_workout` |
| `update_workout` |
| `validate_exercise_names` |

## Docs

- Website: https://lifttrackapp.com
- MCP Server URL: `https://mcp.lifttrackapp.com/`

Logo is the LiftTrack logo from the vendor's plugin submission.

## License

MIT
