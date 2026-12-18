# Chartd

Cursor plugin that connects agents to [Chartd](https://chartdapp.com) through Chartd's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find public Chartd events in the US and Canada. Compare venues and local times on event cards, then open a listing for details and admission options. No Chartd sign-in is needed. The connector is read-only.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Chartd**.
3. Click **Install**.

Or run `/add-plugin chartd` in chat.

## MCP

```json
{
  "mcpServers": {
    "chartd": {
      "type": "http",
      "url": "https://mcp.chartdapp.com/mcp"
    }
  }
}
```

Chartd does not need a sign-in, client ID or API key. The tools are public and read-only.

## What agents can do

| Category | Tools |
| --- | --- |
| Events | `chartd_search_events`, `chartd_get_event`, `chartd_show_event_cards` |

## Docs

- Website: https://chartdapp.com
- Server URL: https://mcp.chartdapp.com/mcp

Logo is the Chartd logo from the vendor's plugin submission.

## License

MIT
