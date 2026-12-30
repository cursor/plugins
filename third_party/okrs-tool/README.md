# OKRs Tool

Cursor plugin that connects agents to [OKRs Tool](https://www.okrstool.com/mcp) through OKRs Tool's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Query active OKR cycles, Key Results, KPIs, predicted risks, team performance, and AI insights - plus log retry-safe KR check-ins and link Asana tasks to initiatives over OAuth 2.1. Requires an OKRs Tool Enterprise workspace.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **OKRs Tool**.
3. Click **Install**, then complete the OKRs Tool sign-in prompt.

Or run `/add-plugin okrs-tool` in chat.

## MCP

```json
{
  "mcpServers": {
    "okrs-tool": {
      "type": "http",
      "url": "https://go.okrstool.com/api/public/mcp-v2"
    }
  }
}
```

OKRs Tool supports dynamic client registration over OAuth 2.1, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `get_okrs` | List OKRs for the active cycle with progress and status |
| `get_okr` | Get a single OKR with all its Key Results |
| `create_checkin` | Log a check-in on a Key Result |
| `get_kpis` | List KPIs with current values and targets |
| `get_cycle` | Get the active cycle details and overall health |
| `get_risks` | Get predicted risks - OKRs and KRs at risk of missing their targets |
| `get_insights` | Get AI-generated insights for the organisation |
| `get_team_performance` | Get team health and OKR performance summary |
| `search_okrs` | Search OKRs and Key Results by keyword |
| `search_initiatives` | Find initiatives by title. Returns id, title, stage, owner, team/department and any linked Asana tasks |
| `link_asana_task_to_initiative` | Link an Asana task (id or Asana task link) from the connected Asana workspace to an initiative |
| `unlink_asana_task` | Remove a linked Asana task from an initiative (nothing changes in Asana) |

## Docs

- Website: https://www.okrstool.com/mcp
- Server URL: https://go.okrstool.com/api/public/mcp-v2

Logo is the OKRs Tool logo from the vendor's plugin submission.

## License

MIT
