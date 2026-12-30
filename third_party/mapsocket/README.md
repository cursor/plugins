# MapSocket

Cursor plugin that connects agents to [MapSocket](https://mapsocket.com) through MapSocket's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about the geofences in your MapSocket project: list them, check which ones contain a point or a list of points, find the nearest ones and measure how far a point is from an edge. It also lists your places and beacons and looks up ground elevation. All ten tools are read-only, and none can show tracked users, trips or events.

## Install

Open **Cursor Settings -> Plugins**, search for **MapSocket**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin mapsocket` in chat.

## MCP

```json
{
  "mcpServers": {
    "mapsocket": {
      "type": "http",
      "url": "https://assistants.mapsocket.com/mcp"
    }
  }
}
```

MapSocket supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

### Geofences, Places, Beacons, and Elevation (Read-Only)

| Tool | Description |
| --- | --- |
| `list_geofences` | List geofences in your MapSocket project |
| `get_geofence` | Get details for a specific geofence |
| `search_geofences` | Search geofences |
| `check_geofence` | Check whether a point is inside a geofence and measure edge distance |
| `check_points` | Check a list of points against geofences |
| `get_location_context` | Get location context for coordinates |
| `list_places` | List places in your project |
| `search_places` | Search places |
| `list_beacons` | List beacons in your project |
| `get_elevation` | Look up ground elevation for a coordinate |

## Docs

- Website: https://mapsocket.com
- MCP server: `https://assistants.mapsocket.com/mcp`

Logo is the MapSocket logo from the vendor's plugin submission.

## License

MIT
