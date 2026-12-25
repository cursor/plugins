# Sakura Seats

Cursor plugin that connects agents to [Sakura Seats](https://sakuraseats.com/) through Sakura Seats's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Plan ANA and JAL award flights between Japan and North America, Hawaii, Asia and Europe. Ask which airlines Sakura Seats covers on a route, how to book with miles or transferred card points, and what past months showed on reviewed Business Class routes. Works in English and Japanese. It does not check live seats, book flights or create alerts: it links to the free search and alert pages on sakuraseats.com. Independent of ANA and JAL.

## Install

Open Cursor Settings -> Plugins, search for Sakura Seats, and click Install. Or run `/add-plugin sakura-seats`.

## MCP

```json
{
  "mcpServers": {
    "sakura-seats": {
      "type": "http",
      "url": "https://mcp.sakuraseats.com/mcp/grok"
    }
  }
}
```

Sakura Seats's MCP server is public and read-only, so no sign-in, client ID, or API key is required.

## What agents can do

| Tool | Description |
| --- | --- |
| `explore_routes` | Check whether award travel between two airports is covered for ANA or JAL and get links to the search calendar, alert setup, or miles guide (English and Japanese). |
| `get_award_booking_guide` | Get step-by-step guidance on booking ANA or JAL award flights with miles or transferred card points (English and Japanese). |
| `get_historical_availability_insights` | Review fixed monthly historical aggregate Business Class availability insights for supported airport directions (English and Japanese). |

## Docs

- Website: https://sakuraseats.com/
- MCP server: https://mcp.sakuraseats.com/mcp/grok

Logo is the Sakura Seats logo from the vendor's plugin submission.

## License

MIT
