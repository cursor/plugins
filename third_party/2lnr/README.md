# 2LNR

Cursor plugin that connects agents to [2LNR](https://2lnr.com) through 2LNR's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

2LNR answers upgrade and saver award questions from its own checks of airline inventory on nonstop flights. Ask which dates a route has upgrade space for your upgrade option, whether your booked flights have space now, who flies a route nonstop, or which days this month look best, and set a seat monitor that tells you when space opens.

Every answer says how old the check is. Seat counts are per upgrade option or award type, never per flight.

## Install

Open Cursor Settings -> Plugins, search for **2LNR**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin 2lnr
```

## MCP

```json
{
  "mcpServers": {
    "2lnr": {
      "type": "http",
      "url": "https://2lnr.com/mcp"
    }
  }
}
```

2LNR requires OAuth sign-in with a 2LNR account.

## What agents can do

### Upgrade and award space

| Tool | Description |
| --- | --- |
| `2lnr_find_upgrade_space` | Find dates on one route with upgrade space for American systemwide upgrades, Delta GUCs and RUCs, or Alaska certificates. |
| `2lnr_find_award_space` | Find saver award space on one route by program, cabin, and date. |
| `2lnr_where_can_i_go` | Find upgrade or award space across many destinations, a region, nearby origins, or several months. |
| `2lnr_recheck_availability` | See stored availability for up to two dates on one nonstop route, or run a live check with the airline. |

### Flights and trips

| Tool | Description |
| --- | --- |
| `2lnr_my_flights` | View your saved trips with local times, cabin booked, upgrade space, and whether a monitor or watch covers each flight. |
| `2lnr_flight_status` | Get live status for up to two flights, with times and the gate, terminal, and baggage claim when posted. |
| `2lnr_disruption_help` | See your options when a flight is delayed or canceled. |
| `2lnr_route_info` | See who flies a route nonstop, with aircraft, weekly flights, season, and whether 2LNR tracks upgrades or awards. |
| `2lnr_seat_map` | See the open seats in one cabin, the best ones for your seat preferences, or whether one seat is open. |

### Watches

| Tool | Description |
| --- | --- |
| `2lnr_watch_preview` | Preview an upgrade alert or seat monitor before starting it. Changes nothing. |
| `2lnr_watch` | Start or change a previewed watch after you agree. |
| `2lnr_watch_undo` | Undo watches the assistant started or changed in the last 24 hours. |
| `2lnr_prepare_watch_change` | Prepare to pause or delete a watch, or turn alerts on or off, with a link you confirm in 2LNR. |

### Account

| Tool | Description |
| --- | --- |
| `2lnr_account` | View your home airports, default airline, searchable upgrade options and award programs, and account limits. |
| `2lnr_loyalty_status` | View your loyalty status tiers, rounded balances, and upgrade certificates with expiry dates. |
| `2lnr_prepare_change` | Prepare an account change, such as adding a booked flight or home airport, with a link you confirm in 2LNR. |

## Docs

- Website: https://2lnr.com
- MCP server: https://2lnr.com/mcp

Logo is the 2LNR logo from the vendor's plugin submission.

## License

MIT
