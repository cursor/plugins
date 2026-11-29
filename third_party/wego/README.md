# Wego

Cursor plugin that connects agents to [Wego](https://www.wego.com), the flight and hotel metasearch, through Wego's official public remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search live flight and hotel prices, compare fares and room rates across providers, find the cheapest destinations or travel dates from an origin, read nonstop flight timetables, resolve cities, airports, districts, hotels, and landmarks to the codes the search tools take, and look up public holidays and visa-free destinations for trip planning. Every result that has a price comes with a wego.com link to continue to booking.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Wego**.
3. Click **Install**.

Or run `/add-plugin wego` in chat.

## MCP

```json
{
  "mcpServers": {
    "wego": {
      "type": "http",
      "url": "https://mcp.wego.com/public-app/v1/mcp"
    }
  }
}
```

No authentication is required. The server is public and stateless: there is no Wego account, API key, token, or header to configure, and nothing to sign in to. (Wego's separate HTTP API and CLI use OAuth2; this plugin does not configure them.)

## What agents can do

| Area | Tools |
| --- | --- |
| Places | `places_find_location`, `places_get_nearest_airport` |
| Flights | `flights_search`, `flights_search_anywhere`, `flights_one_way_price`, `flights_schedule` |
| Hotels | `hotels_search`, `hotels_get_rooms`, `hotels_get_photos` |
| Trip planning | `holidays_lookup`, `visa_free_destinations` |

The server listed 11 tools at the time of writing and is the source of truth for tool names and schemas. All of them are read-only searches (annotated `readOnlyHint: true`, `destructiveHint: false`); there are no booking, payment, account, or write tools. Call `places_find_location` with a city name as a quick smoke test after installing; it needs no sign-in.

## Notes

- `flights_search` and `hotels_search` are asynchronous. The first call starts a search and returns a `searchId` with no results; the agent waits `pollAgainInSeconds`, calls the same tool again with that `searchId`, and repeats while `status` is `incomplete` (about 30 seconds in total). The server's instructions tell agents to stop after three reads and use what they have. Filters, sorting, and paging are applied by calling again with the same `searchId`; new filters replace the old ones.
- Call `places_find_location` first to get the city or airport IATA code, hotel ID, or coordinates that the flight and hotel tools take.
- Hotel prices are per night for all rooms in the search together, not per room.
- Prices are live and change. Wego asks agents to pass on the price, currency, and link from the result rather than inventing one.
- `visa_free_destinations` only covers countries Wego flies to and is a guide, not official visa advice.
- Nothing is booked or paid for through this plugin. Booking happens on wego.com or the provider site the result links to.

## Docs

- Wego MCP server: https://agents.wego.com/mcp
- Wego for AI agents (overview): https://agents.wego.com/overview
- Wego agent plugin and skill (open source): https://github.com/wego/skills
- Server URL: https://mcp.wego.com/public-app/v1/mcp

Logo is Wego's official mark, rasterized from the SVG favicon published on agents.wego.com.

## License

MIT
