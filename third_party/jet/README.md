# JET

Cursor plugin that connects agents to [JET](https://jetshr.com.br) through JET's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

JET city mobility: ask how to get from A to B and get a door-to-door route with a JET shared e-scooter on a live map, with time and price. Also shows scooters nearby and the nearest powerbank station. Every JET city, in the user's language.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **JET**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin jet` in chat.

## MCP

```json
{
  "mcpServers": {
    "jet": {
      "type": "http",
      "url": "https://jet-mcp.jetml.farm/mcp"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. The server answers without sign-in; when this plugin was added, a read-only `show_scooters_nearby` call worked with no credentials. If JET adds sign-in later, Cursor prompts for it when the plugin connects.

## What agents can do

| Category | Tools |
| --- | --- |
| Routes | `plan_trip`, `get_plan` |
| Scooters nearby | `show_scooters_nearby`, `get_area` |
| Powerbank stations | `show_powerbanks_nearby`, `get_station_route` |
| Feedback | `report_feedback`, `send_feedback` |

## Docs

- Website: https://jetshr.com.br
- Server URL: https://jet-mcp.jetml.farm/mcp

Logo is the JET logo from the vendor's plugin submission.

## License

MIT
