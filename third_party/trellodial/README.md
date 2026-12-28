# TrelloDial

Cursor plugin that connects agents to [TrelloDial](https://trellodial.com) through TrelloDial's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

TrelloDial is the triple-line dialer for real estate teams on Follow Up Boss. This plugin lets you ask about your team's dialing in plain language: dials, connects and talk time by caller, call history with AI summaries, transcripts and recording links, plus viewing and updating the live transfer schedule.

## Install

In Cursor, open **Settings -> Plugins**, search for **TrelloDial**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin trellodial
```

## MCP

```json
{
  "mcpServers": {
    "trellodial": {
      "type": "http",
      "url": "https://app.trellodial.com/api/mcp"
    }
  }
}
```

TrelloDial uses OAuth 2.1 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own TrelloDial account.

## What agents can do

### Account and Team

| Tool | Description |
| --- | --- |
| `whoami` | Get the signed-in user |
| `list_users` | List users |

### Calls and Stats

| Tool | Description |
| --- | --- |
| `list_calls` | List calls |
| `get_call` | Get a call |
| `get_call_recording_link` | Get a link to a call recording |
| `get_dialing_stats` | Get dialing statistics |

### Live Transfer Schedule

| Tool | Description |
| --- | --- |
| `get_live_transfer_schedule` | Get the live transfer schedule |
| `set_live_transfer_shifts` | Set live transfer shifts |
| `reset_live_transfer_days` | Reset live transfer days |
| `set_live_transfer_backup_number` | Set the live transfer backup number |

## Docs

- Website: https://trellodial.com
- MCP Server URL: https://app.trellodial.com/api/mcp

Logo is the TrelloDial logo from the vendor's plugin submission.

## License

MIT
