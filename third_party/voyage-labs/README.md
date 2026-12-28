# Voyage Labs

Cursor plugin that connects agents to [Voyage Labs](https://voyagelabs.ai) through Voyage Labs's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Atlas by Voyage Labs searches live flights and hotels. Ask in plain words and get real options: flights with the total fare for everyone travelling, stops, times and what the fare includes; hotels with the price for the whole stay, rooms, meals and cancellation deadlines. Sort or filter the results without starting over. When one looks right, a Book with Atlas link opens checkout in your browser. The plugin itself only searches: it never books, holds or charges anything. Free to use, with no account or sign-in needed to search.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Voyage Labs**.
3. Click **Install**.

Or run `/add-plugin voyage-labs` in chat.

## MCP

```json
{
  "mcpServers": {
    "voyage-labs": {
      "type": "http",
      "url": "https://mcp.voyagelabs.ai/mcp"
    }
  }
}
```

No account or sign-in is required to search, so there is no client ID or API key to configure.

## What agents can do

| Category | Tools |
| --- | --- |
| Flights | `search_flights`, `get_search_results` |
| Hotels | `search_hotel_places`, `search_hotels`, `get_hotel_search`, `get_hotel_rates` |

## Docs

- Website: https://voyagelabs.ai
- Server URL: https://mcp.voyagelabs.ai/mcp

Logo is the Voyage Labs logo from the vendor's plugin submission.

## License

MIT
