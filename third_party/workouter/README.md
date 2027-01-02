# Workouter

Cursor plugin that connects agents to [Workouter](https://workouter.co) through Workouter's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Design structured workouts and training plans in conversation and send them to Apple Watch or Garmin, with intervals, targets and alerts your watch runs for you.

## Install

Open Cursor Settings -> Plugins, search for **Workouter**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin workouter
```

## MCP

```json
{
  "mcpServers": {
    "workouter": {
      "type": "http",
      "url": "https://workouter.co/api/mcp"
    }
  }
}
```

Workouter requires OAuth sign-in with a Workouter account.

## What agents can do

### Workouts

| Tool | Description |
| --- | --- |
| `create_workout` | Save a structured workout to your Workouter library and, unless you only want it saved, request delivery to your watch. |
| `get_workout` | View the full structure of one of your workouts. |
| `list_workouts` | List your saved workouts, newest first. |
| `get_workout_options` | List the workout, goal, and alert types Apple Watch accepts for an activity and location. |
| `search_exercises` | Look up a strength exercise by name in Garmin's exercise catalog. |
| `email_workout_link` | Email the link for a saved workout to the address on your Workouter account. |

### Training plans

| Tool | Description |
| --- | --- |
| `create_plan` | Create a named training plan and schedule saved workouts. |
| `list_plans` | List your training plans, newest first, with day counts and the next upcoming date. |
| `get_plan` | View one training plan, including its notes and each day's date, workout, and status. |
| `update_plan_day` | Change one day of a plan. |
| `remove_plan_day` | Remove one upcoming day from a plan. |
| `update_plan_notes` | Replace a training plan's notes. |

### Watches and delivery

| Tool | Description |
| --- | --- |
| `list_devices` | List the watches saved to your account, with the preferred device. |
| `add_watch` | Save which watch you have to your account. |
| `set_preferred_device` | Choose your preferred watch. |
| `send_workout_to_garmin` | Request delivery of a saved workout to a linked Garmin. |
| `get_delivery_status` | Check whether your account has an Apple Watch registered for automatic delivery. |
| `get_workout_delivery_status` | Check the recorded delivery status of one saved workout. |

### Profile and account

| Tool | Description |
| --- | --- |
| `get_training_profile` | Read your saved training units, running paces, cycling FTP, and heart-rate values or zones. |
| `update_training_profile` | Update the training preferences saved to your account. |
| `get_quota` | Check your remaining weekly Watch deliveries and subscription tier. |
| `whoami` | Show the email address of the connected Workouter account. |
| `send_feedback` | Send the Workouter team a problem report or feature request. |

## Docs

- Website: https://workouter.co
- MCP server: https://workouter.co/api/mcp

Logo is the Workouter logo from the vendor's plugin submission.

## License

MIT
