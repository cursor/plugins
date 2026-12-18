# TravelDeals

Cursor plugin that connects agents to [TravelDeals](https://traveldeals.com) through TravelDeals's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

TravelDeals helps travelers decide where and when to stay using dated hotel price records. They can check a city's least expensive months, find destinations within a nightly budget, compare hotels on the same stay basis and find lower-priced check-in dates. Each result links to a TravelDeals price report. Travelers can check current prices and terms on the website. The app only reads published measurements. It cannot check availability, hold rooms, sign users up, book or take payment.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **TravelDeals**.
3. Click **Install**.

Or run `/add-plugin traveldeals` in chat.

## MCP

```json
{
  "mcpServers": {
    "traveldeals": {
      "type": "http",
      "url": "https://traveldeals.com/mcp?connector=grok"
    }
  }
}
```

TravelDeals does not need a sign-in, client ID or API key. The tools are public and read-only.

## What agents can do

| Category | Tools |
| --- | --- |
| Cities | `list_cities`, `city_price_calendar`, `cheapest_cities_in_month`, `discover_destinations` |
| Hotels | `find_hotels`, `hotel_prices`, `compare_hotels`, `find_cheaper_dates` |
| Deals | `live_deals` |

## Docs

- Website: https://traveldeals.com
- Server URL: https://traveldeals.com/mcp?connector=grok

Logo is the TravelDeals logo from the vendor's plugin submission.

## License

MIT
