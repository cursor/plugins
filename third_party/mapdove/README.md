# MapDove

Cursor plugin that connects agents to [MapDove](https://mapdove.com) through MapDove's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about places, brands and markets: the busiest places in a market, a brand's performance, trade areas, and who lives nearby. MapDove can also check a site for a new store or compare several sites. Visits are modeled estimates, not measurements, and coverage varies by country. All tools are read-only. You sign in with your own MapDove account; a free account works.

## Install

In Cursor, open **Settings -> Plugins**, search for **MapDove**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin mapdove`.

## MCP

```json
{
  "mcpServers": {
    "mapdove": {
      "type": "http",
      "url": "https://api.mapdove.com/mcp"
    }
  }
}
```

MapDove supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own MapDove account.

## What agents can do

All 31 tools are read-only.

| Area | What it does | Tools |
| --- | --- | --- |
| Search and reference | Search MapDove, fetch a result, find places, and list the brands, categories and cities it covers | `search`, `fetch`, `search_places`, `list_brands`, `list_categories`, `list_cities` |
| Places | Look up a place's details, visits, history, seasonality, trade area, workforce, and what is nearby | `place_detail`, `place_visits`, `place_history`, `place_seasonality`, `place_trade_area`, `place_workforce`, `place_nearby` |
| Brands | Check a brand's performance and history and see which brands its visitors also shop | `brand_performance`, `brand_history`, `cross_shopping` |
| Markets | Get a market overview, rankings, market share, history, seasonality, migration, and visitor journeys | `market_overview`, `rankings`, `market_share`, `market_history`, `market_seasonality`, `market_migration`, `visitor_journeys` |
| Areas and catchments | Analyze an area, its catchment, and its daytime workforce | `area_analysis`, `catchment`, `workforce_area` |
| Site selection | Check a site for a new store, rate its suitability, score and compare several sites, forecast visits with a Huff model, and find missing tenants | `site_check`, `site_suitability`, `score_sites`, `huff_forecast`, `tenant_gaps` |

## Docs

- Website: https://mapdove.com
- MCP server URL: https://api.mapdove.com/mcp

Logo is the MapDove logo from the vendor's plugin submission.

## License

MIT
