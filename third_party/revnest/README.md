# Revnest

Cursor plugin that connects agents to [Revnest](https://revnest.com/portfolio) through Revnest's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Short term rental data for every market you operate in. All public data from airbnb, vrbo, booking .com as well as directly sourced reservation data.

## Install

Open Cursor Settings -> Plugins, search for **Revnest**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin revnest
```

## MCP

```json
{
  "mcpServers": {
    "revnest": {
      "type": "http",
      "url": "https://nestapi.revnest.com/mcp/connector"
    }
  }
}
```

Revnest requires OAuth sign-in with a Revnest account.

## What agents can do

### Markets

| Tool | Description |
| --- | --- |
| `list_markets` | List the markets your Revnest Markets subscription includes. |
| `market_listings` | List short-term rental listings around a point inside a subscribed market. |
| `listing_availability` | Get the availability calendar for one property in a subscribed market. |
| `listing_content` | Get the content for one property in a subscribed market, across channels. |
| `list_saved_areas` | List the areas your account drew and saved on the Revnest Markets map. |
| `saved_area_summary` | Get typical revenue, ADR, occupancy, seasonality, supply, and the top 10 listings for one saved area. |

### Direct Market data

| Tool | Description |
| --- | --- |
| `direct_market_options` | List the bedroom groups, booking currencies, and dates available for one subscribed market. |
| `direct_market_kpis` | Get occupancy, ADR, RevPAR, revenue, nights, length of stay, and booking window for one subscribed market. |
| `direct_market_pace` | Compare a market's KPIs with the same stay dates one year earlier. |

### Listings and nightly data

| Tool | Description |
| --- | --- |
| `list_clients` | List the clients you can read, with their listing counts. |
| `search` | Search your listings by free text. |
| `fetch` | Get one listing from search, with its last 30 nights summarised. |
| `search_listings` | Search enriched listings with attributes, PriceLabs metrics, and currency. |
| `get_listing` | Get every provider record for one client's listing. |
| `list_nightly_insights` | List nightly status, rate, reservation, and market data for a client or chosen listings. |
| `summarize_nightly_insights` | Summarise occupancy, reservations, and revenue by period and dimension. |

### Portfolio reports

| Tool | Description |
| --- | --- |
| `list_portfolios` | List the portfolios you can access. |
| `list_portfolio_listings` | List a portfolio's report listings and filter details. |
| `get_portfolio_options` | List the parameters, defaults, and filter values for a portfolio report. |
| `show_portfolio_dashboard` | Open the interactive Revnest Portfolio Dashboard for one report. |
| `portfolio_performance_pace` | Get portfolio and listing KPIs with comparison changes and optional trends. |
| `portfolio_revenue_potential` | Get annual and live-month revenue projections for a portfolio, with explanations and listing rows. |
| `portfolio_booking_curve` | Get cumulative booking curves for a selected stay-date window. |
| `portfolio_bookings_pickup` | Get daily or weekly booking pickup for a booking-date window. |
| `portfolio_reservation_year_over_year` | Compare recent bookings with aligned prior-year stay nights. |
| `portfolio_market_comparison` | Compare market KPIs for selected cities, with map data. |
| `portfolio_market_pace` | Get Direct Market pace for selected cities or saved areas. |
| `portfolio_listing_comparison` | Compare a listing with its saved OTA comps or Direct Market area, in map and calendar views. |
| `portfolio_airbnb_daily_rank` | Get daily median Airbnb ranks for a portfolio's listings. |
| `portfolio_airbnb_reviews` | Get the latest Airbnb review data for each listing. |

### Portfolio settings

| Tool | Description |
| --- | --- |
| `get_portfolio_listing_benchmarks` | Read a listing's saved OTA comps and Direct Market area. |
| `set_listing_ota_comps` | Add or remove Airbnb listings in a listing's saved OTA comps. |
| `set_listing_direct_market_area` | Replace a listing's saved Direct Market area. |
| `clear_listing_direct_market_area` | Remove a listing's saved Direct Market area. |
| `set_portfolio_listing_group` | Create or update a saved listing group. |
| `set_portfolio_listing_rental_type` | Classify listings as short-term, weekly, or long-term for Market Overview. |
| `list_portfolio_combos` | List a portfolio's combined listings and their setups. |
| `preview_portfolio_combo` | Check a combined-listing setup without saving it. |
| `confirm_portfolio_combo` | Save a previewed combined-listing setup within 15 minutes of the preview. |

## Docs

- Website: https://revnest.com/portfolio
- MCP server: https://nestapi.revnest.com/mcp/connector

Logo is the Revnest logo from the vendor's plugin submission.

## License

MIT
