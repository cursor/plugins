# Trip.com

Cursor plugin that connects agents to [Trip.com](https://www.trip.com) through Trip.com's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Looking for your next flight? Search and compare flights directly in Grok with Trip.com! Whether you have specific dates in mind or flexible travel plans, explore fares and find a flight that fits your schedule and budget.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Trip.com**.
3. Click **Install**.

Or run `/add-plugin trip-com` in chat.

## MCP

```json
{
  "mcpServers": {
    "trip-com": {
      "type": "http",
      "url": "https://fly.trip.com/flight/mcp/grok"
    }
  }
}
```

Trip.com does not need a sign-in, client ID or API key. The tools are public and read-only.

## What agents can do

| Category | Tools |
| --- | --- |
| Flight search | `search_flights`, `search_low_price_flights`, `search_low_price_flights_v2` |
| Guide | `flight_tools_intro` |

## Docs

- Website: https://www.trip.com
- Server URL: https://fly.trip.com/flight/mcp/grok

Logo is the Trip.com logo from the vendor's plugin submission.

## License

MIT
