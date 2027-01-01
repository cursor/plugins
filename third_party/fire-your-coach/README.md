# Fire Your Coach

Cursor plugin that connects agents to [Fire Your Coach](https://fireyourcoach.co) through Fire Your Coach's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Your training record from the Fire Your Coach app: plan, sessions, conditioning and readiness. Reads your record and, when you ask, checks and changes your plan.

## Install

In Cursor, open **Settings -> Plugins**, search for **Fire Your Coach**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin fire-your-coach
```

## MCP

```json
{
  "mcpServers": {
    "fire-your-coach": {
      "type": "http",
      "url": "https://app.fireyourcoach.co/mcp"
    }
  }
}
```

Fire Your Coach supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Fire Your Coach account.

## What agents can do

### Overview and Account

| Tool | Description |
| --- | --- |
| `describe` | Describe |
| `get_state` | Get state |
| `get_subscription_status` | Get subscription status |
| `send_feedback` | Send feedback |

### Plans and Sessions

| Tool | Description |
| --- | --- |
| `get_today_session` | Get today's session |
| `get_active_plan` | Get the active plan |
| `get_plan_history` | Get plan history |
| `get_session_history` | Get session history |
| `get_plan_vs_actual` | Get plan versus actual |
| `get_plan_balance` | Get plan balance |
| `get_programming_balance` | Get programming balance |

### Exercises and Strength

| Tool | Description |
| --- | --- |
| `search_exercises` | Search exercises |
| `find_substitutes` | Find substitutes |
| `get_exercise_history` | Get exercise history |
| `get_strength_trajectory` | Get strength trajectory |
| `get_lift_highlights` | Get lift highlights |
| `get_muscle_volume` | Get muscle volume |

### Conditioning and Recovery

| Tool | Description |
| --- | --- |
| `get_conditioning_history` | Get conditioning history |
| `get_outside_activities` | Get outside activities |
| `get_recovery_signals` | Get recovery signals |

### Importing and Changing Plans

| Tool | Description |
| --- | --- |
| `preview_plan_import` | Preview a plan import |
| `import_plan` | Import a plan |
| `propose_plan_change` | Propose a plan change |
| `apply_plan_change` | Apply a plan change |
| `undo_plan_change` | Undo a plan change |

## Docs

- Website: https://fireyourcoach.co
- MCP Server URL: https://app.fireyourcoach.co/mcp

Logo is the Fire Your Coach logo from `fireyourcoach.co`.

## License

MIT
