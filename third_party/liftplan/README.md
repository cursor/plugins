# LiftPlan

Cursor plugin that connects agents to [LiftPlan](https://liftplan.app/) through LiftPlan's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

LiftPlan is a strength training log. Connect your account to read your workouts, track estimated 1RM and volume, log sessions and build training plans by chatting.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **LiftPlan** and click Install.
3. Complete the LiftPlan sign-in prompt.

Or run `/add-plugin liftplan`.

## MCP

```json
{
  "mcpServers": {
    "liftplan": {
      "type": "http",
      "url": "https://api.liftplan.app/mcp"
    }
  }
}
```

LiftPlan uses OAuth sign-in, so there is no client ID or API key to configure. Each person signs in with their own LiftPlan account and chooses read-only or write access on the consent screen.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Workouts | Read workouts newest first, one workout with full sets, and log, import, edit or delete workouts | `list_workouts`, `get_workout`, `add_workout`, `import_workouts`, `update_workout`, `delete_workout` |
| Plans | Read and build training plans from templates | `list_plans`, `list_templates`, `create_plan`, `update_plan`, `get_suggestions` |
| Exercises and goals | Browse the exercise library, match exercise names and read 1RM goals | `list_exercises`, `find_exercises`, `list_goals` |
| Profile and recovery | Read the profile, remaining daily reads and writes, and HRV levels | `get_profile`, `get_hrv` |

## Docs

- Website: https://liftplan.app/
- Server URL: https://api.liftplan.app/mcp

Logo is the LiftPlan logo from the vendor's plugin submission.

## License

MIT
