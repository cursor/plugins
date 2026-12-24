# My NextTrain

Cursor plugin that connects agents to [My NextTrain](https://mynexttrain.app) through My NextTrain's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find the next train, subway, or bus you can actually catch across major U.S. cities (NYC, NJ, Boston, Philly, DC, Chicago, Denver, SF Bay Area, and LA). Accounts for live delays, cancellations, transfers, and your walk or drive to the station - so you always know when to head out the door.

## Install

In Cursor, open **Settings -> Plugins**, search for **My NextTrain**, and click **Install**. No sign-in is required.

Or install via command:

```
/add-plugin my-nexttrain
```

## MCP

```json
{
  "mcpServers": {
    "my-nexttrain": {
      "type": "http",
      "url": "https://mcp.mynexttrain.app/mcp"
    }
  }
}
```

My NextTrain is a public read-only MCP server with no sign-in or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_transit_systems` | List the rail, subway and bus systems covered (New York, New Jersey, Boston, Philadelphia, Washington DC, Chicago, Denver, San Francisco Bay Area, Los Angeles). |
| `search_stations` | Find stations or stops by name, common abbreviation, stop_id, or coordinates. |
| `get_next_trains` | Plan a trip with the next trains, subways, or buses a rider can catch between two stations or coordinates. |
| `get_station_departures` | Departure board for one station with live times, delays, tracks, destinations, and train numbers. |
| `get_trip_status` | Follow one run with next stop, delay, remaining stops, track, vehicle position, and crowding. |
| `get_vehicle_positions` | Live vehicle coordinates, heading, next stop, and crowding by route or station. |
| `get_accessibility_status` | Elevators and escalators out of service with reason, expected return, and suggested alternatives. |
| `get_service_alerts` | Current delays, detours, closures, and planned work filtered by route or station. |
| `get_quota_status` | Access tier, daily limit, requests left today, and reset time. |

## Docs

- Website: https://mynexttrain.app
- MCP Server URL: https://mcp.mynexttrain.app/mcp

Logo is the My NextTrain logo from the vendor's plugin submission.

## License

MIT
