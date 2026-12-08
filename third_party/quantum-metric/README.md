# Quantum Metric

Cursor plugin that connects agents to [Quantum Metric](https://www.quantummetric.com), the digital analytics and session replay platform, through Quantum Metric's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Confirm the subscription, workspace, and timezone; run ad-hoc analytics queries and saved queries; run funnels and analyze where users drop off; read dashboards and run their cards; resolve page names, events, metrics, and business concepts to real objects; summarize sessions and users, read session hits, and get replay screenshots and links; and load Quantum Metric's own guidance for building queries.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Quantum Metric**.
3. Click **Install**, then complete the Quantum Metric sign-in prompt and approve access.

Or run `/add-plugin quantum-metric` in chat.

In Grok Bot, open **Settings → Plugins**, install **Quantum Metric**, and complete the same Quantum Metric sign-in.

## MCP

```json
{
  "mcpServers": {
    "quantum-metric": {
      "type": "http",
      "url": "https://api.quantummetric.com/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth through Quantum Metric sign-in, with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Quantum Metric sign-in when the plugin connects, and each user signs in with their own Quantum Metric account. You choose the subscription when you sign in.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a Quantum Metric account. Every call runs as you, with your role, permissions, workspace, and timezone. A tool that answers "You do not have access to this feature" needs a role change from a Quantum Metric admin.

## What agents can do

| Area | Tools |
| --- | --- |
| Session context | `get_context`, `list_workspaces` |
| Query guidance | `search_skills`, `get_skill`, `load_skill_resource` |
| Analytics queries | `run_query`, `discover_page_candidates`, `list_events`, `get_event`, `search_event_values`, `catalog_metrics`, `catalog_summary` |
| Saved queries, dashboards & concepts | `list_saved_queries`, `run_saved_query`, `list_dashboards`, `get_dashboard`, `execute_dashboard_card`, `list_concepts`, `get_concept` |
| Funnels | `list_funnels`, `run_funnel`, `analyze_funnel_dropoff` |
| Sessions & users | `get_session_summary`, `get_user_summary`, `get_session_hits`, `get_replay_screenshot`, `get_session_replay_urls` |

Quantum Metric documents these tools in its plugin skills; the server offers more. The hosted server is the source of truth for tool names and schemas; see [Quantum Metric's plugin repository](https://github.com/quantummetric/qm-plugin-cursor) for the current list. Call `get_context` as a read-only smoke test after connecting; it returns the subscription, workspace, and timezone for the session.

## Notes

- Have the agent call `get_context` first and state the subscription, workspace, and timezone before giving any numbers.
- The session starts in your current workspace and profile timezone. To use another workspace, call `list_workspaces` and pass its ID as `workspace` on every later call; "Error: no workspace set" means none was passed. Pass `timezone` on tools that accept it.
- Before building a query, the agent should call `search_skills` and load what it returns with `get_skill` and `load_skill_resource`. Quantum Metric treats that guidance as the source of truth for query construction.
- Analytics queries are limited to 120 seconds. Narrow the time range, add filters, or run a saved query if one times out.
- A tool ignores parameters it does not define, so check names against the tool definition when a filter seems to have no effect.
- The server is for targeted questions. For bulk data movement, use the Quantum Metric API.
- A 401 means the access token expired or was rejected; sign in to Quantum Metric again.
- Revoke access by disconnecting the plugin.

## Docs

- Quantum Metric Cursor plugin repository: https://github.com/quantummetric/qm-plugin-cursor
- Quantum Metric support portal: https://thequad.quantummetric.com/
- Server URL: https://api.quantummetric.com/mcp

Logo is the official logo published in Quantum Metric's `quantummetric/qm-plugin-cursor` repository on GitHub (`logo.png`).

## License

MIT
