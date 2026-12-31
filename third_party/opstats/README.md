# OPStats

Cursor plugin that connects agents to [OPStats](https://opstats.gg/) through OPStats' hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

OPstats connects your agent to analytics for your Roblox games. Ask how players, sessions, retention, and revenue changed after an update, find where players drop off in a funnel, inspect individual sessions and events, or export raw data. With edit access, it can also build and update your OPstats dashboards.

## Install

Open Cursor Settings -> Plugins, search for **OPStats**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin opstats
```

## MCP

```json
{
  "mcpServers": {
    "opstats": {
      "type": "http",
      "url": "https://app.opstats.gg/mcp"
    }
  }
}
```

OPStats requires OAuth sign-in with an OPStats account. The server supports dynamic client registration, so there is no client ID or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_games` | List the games this connection can read, with their IDs, Roblox universe IDs, and time zones. |
| `list_events` | List every event a game has sent, with seven-day counts, player counts, and property keys. |
| `get_event_schema` | Get one event's properties, types, example values, description, and volume. |
| `get_overview` | Get headline metrics such as players, sessions, playtime, revenue, and errors, compared with the previous period. |
| `get_live` | Get players online right now, live servers, and the most recent events. |
| `query` | Run an analytics query for a trend, metric, breakdown, funnel, retention, or distribution. |
| `funnel` | Measure conversion through ordered steps within a time window, per player or per session. |
| `retention` | Measure the share of players who return each day or week after their first visit. |
| `recent_events` | List raw events newest first, filtered by name, player, session, or server. |
| `search_profiles` | Search players by username, display name, or user ID, with lifetime playtime, sessions, and Robux spent. |
| `get_power_users` | Show how concentrated playtime and spending are among top players, with leaderboards. |
| `get_pricing` | Compare what players paid with default prices by country, product, and player, with estimated earnings and payer conversion. |
| `get_profile` | Get one player's stats, devices, purchases, and recent sessions. |
| `list_sessions` | List sessions with duration, active time, events, and Robux. |
| `get_session_timeline` | Get one session's summary and every event in it, in order. |
| `get_sdk_setup` | Get instructions for installing and using the Roblox Luau SDK in a game. |
| `list_dashboards` | List the dashboards for a game. |
| `get_dashboard` | Get a dashboard with its widgets, queries, and layout. |
| `export_data` | Export raw events, sessions, or players in bulk as CSV, NDJSON, or Parquet. |
| `create_dashboard` | Create an empty dashboard or one from a template. |
| `add_widget` | Add a widget to a dashboard. |
| `update_widget` | Change a widget's title, description, visualization, query, options, or layout. |
| `remove_widget` | Delete a widget from its dashboard. |

## Docs

- Website: https://opstats.gg/
- MCP server: https://app.opstats.gg/mcp

Logo is the OPStats logo provided by OPStats.

## License

MIT
