# Assembled

Cursor plugin that connects agents to [Assembled](https://www.assembled.com), the workforce management platform for support teams, through Assembled's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about schedules, forecasts, adherence, staffing, and real-time performance across queues, agents, teams, and sites; compare forecast with actuals; diagnose SLA misses; and, with the right role, create forecast adjustments and publish overtime or voluntary time off — all from the signed-in Assembled account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Assembled**.
3. Click **Install**, then complete the Assembled sign-in prompt.

Or run `/add-plugin assembled` in chat.

## MCP

```json
{
  "mcpServers": {
    "assembled": {
      "type": "http",
      "url": "https://data.mcp.assembledhq.com/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) against the authorization server on `data.mcp.assembledhq.com`, which supports both Dynamic Client Registration and Client ID Metadata Documents; the sign-in page is on `app.assembledhq.com`. Cursor registers itself and prompts for Assembled sign-in when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own Assembled account, and the connection uses the Assembled instance that account belongs to.

## Before you connect

- The MCP server is available on Assembled's **Pro** and **Enterprise** plans.
- Your Assembled role needs MCP access: the Admin role, or a custom role with **Assembled MCP** set to *Can access all data via the MCP* (read) or *Can access and make changes to all data via MCP* (read and write). MCP access gives that role read access to all data available through MCP regardless of its other data restrictions, so connect only from an AI assistant your organization has approved.
- Data is available from October 2025 onward.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Metrics | `get_metrics_catalog`, `query_metrics` — browse the metrics catalog and query individual, team, queue, SLA, CSAT, and other operational metrics | — |
| Forecasts | `get_forecasted_vs_actual`, `get_forecast_adjustments` — compare forecasted and actual volume, handle time, service level, and staffing; list adjustments | `create_forecast_adjustments` |
| Staffing | `get_staffing_parameters`, `get_bpo_heatmap` — shrinkage, productivity, handle time, and service level targets per queue; required vs. scheduled vs. actual heads for BPOs | — |
| Scheduling | `get_schedule`, `get_schedule_history`, `get_agent_time_summaries` — who is scheduled when, who changed a schedule, and per-person overtime, time off, and VTO totals | — |
| Overtime and VTO | `get_overtime_and_vto` — view overtime and voluntary time off slots | `create_overtime_and_vto` — publish new slots |
| Agent states | `get_agent_states` — team members' states from connected platforms | — |
| Setup | `get_workforce_config`, `get_current_time` — IDs of queues, sites, teams, skills, and channels; current date and time | — |

Assembled documents 16 tools at the time of writing. The hosted server is the source of truth for tool names and schemas; see [Assembled MCP server](https://support.assembled.com/hc/en-us/articles/45407559982221-Assembled-MCP-server) for the current list. Ask "What Assembled metrics can I analyze?" as a read-only smoke test after connecting; it should answer from `get_metrics_catalog`.

## Notes

- `create_forecast_adjustments` and `create_overtime_and_vto` change data in Assembled and need the read-and-write MCP role. Review what the agent proposes before approving.
- Forecast vs. actual comparisons cover one channel at a time on your primary schedule, over ranges of up to about 6 months. Results are grouped by 15 minutes (under a day), 1 hour (a day to a week), or 1 day (longer).
- Not available through MCP: AI agent results (chat, email, and voice AI metrics), the dates and types of pending time-off requests, and people or headcount data such as skill history and queue assignments.
- Which metrics you can query depends on the metrics available to your company.
- Assembled logs which tools were called and whether they succeeded, but not prompts, and does not use your data to train models.
- To switch Assembled instances, disconnect the plugin and sign in again with the other instance's account. Revoke access by disconnecting the plugin in Cursor.

## Docs

- Assembled MCP server: https://support.assembled.com/hc/en-us/articles/45407559982221-Assembled-MCP-server
- Assembled MCP server setup: https://support.assembled.com/hc/en-us/articles/50301337480973-Assembled-MCP-server-setup
- Prompts for the Assembled MCP server: https://support.assembled.com/hc/en-us/articles/50301337473677-Prompts-for-the-Assembled-MCP-server
- Server URL: https://data.mcp.assembledhq.com/mcp

Logo is Assembled's official square app icon, the 256×256 `apple-touch-icon` published on assembled.com.

## License

MIT
