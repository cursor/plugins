# Sunčani Hvar

Cursor plugin that connects agents to [Sunčani Hvar](https://www.suncanihvar.com/ai) through Sunčani Hvar's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search Sunčani Hvar hotels on the island of Hvar, check live availability and get price quotes with direct booking links. Read-only, no login needed.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Sunčani Hvar** and click Install.

Or run `/add-plugin suncani-hvar`.

## MCP

```json
{
  "mcpServers": {
    "suncani-hvar": {
      "type": "http",
      "url": "https://mcp.suncanihvar.com/mcp"
    }
  }
}
```

Sunčani Hvar's tools are public and read-only, so there is no sign-in, client ID or API key to configure.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Hotels | Browse and compare Sunčani Hvar hotels, and read about one hotel. | `find_hotels`, `get_hotel` |
| Stays | Check live room availability and prices, and get the total for a chosen room with a booking link. | `get_availability`, `get_price_quote` |

## Docs

- Website: https://www.suncanihvar.com/ai
- Server URL: https://mcp.suncanihvar.com/mcp

Logo is the Sunčani Hvar logo from the vendor's plugin submission.

## License

MIT
