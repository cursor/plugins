# GuruWalk

Cursor plugin that connects agents to [GuruWalk](https://guruwalk.com) through GuruWalk's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find and book free walking tours (pay-what-you-want, led by local guides) and paid activities, tickets and day trips in 1,000+ cities. Search a city, check live availability for a date, time and group size, read itinerary, languages, meeting point and verified reviews, and get a booking link to guruwalk.com. Read-only, no sign-in needed.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **GuruWalk** and click Install.

Or run `/add-plugin guruwalk`.

## MCP

```json
{
  "mcpServers": {
    "guruwalk": {
      "type": "http",
      "url": "https://back.guruwalk.com/mcp"
    }
  }
}
```

GuruWalk's tools are public and read-only, so there is no sign-in, client ID or API key to configure.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Search | Search a destination for free walking tours and paid activities, or browse by category. | `search_tours_activities_by_destination`, `get_tours_activities_by_category` |
| Tours | Check availability, read full tour details, and show a selection of tours as cards. | `get_product_availability`, `get_product_detail`, `show_tours_activities` |
| Support | Read an official GuruWalk traveler support guide. | `get_support_guide` |

## Docs

- Website: https://guruwalk.com
- Server URL: https://back.guruwalk.com/mcp

Logo is the GuruWalk logo from the vendor's plugin submission.

## License

MIT
