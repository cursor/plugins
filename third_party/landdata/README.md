# LandData

Cursor plugin that connects agents to [LandData](https://www.landata.co.kr) through LandData's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search Korean court auctions and public sales (Onbid) in plain language. Find active listings by region, property type, price, failed rounds and sale date, then read tenant and registered-rights data, estimate acquisition costs, and check real transaction prices, land and apartment data. Read-only, free, no account needed. Listings are in Korean.

## Install

Open Cursor Settings -> Plugins, search for **LandData**, and click **Install**. Or run:

```
/add-plugin landdata
```

## MCP

```json
{
  "mcpServers": {
    "landdata": {
      "type": "http",
      "url": "https://mcp.landata.co.kr/mcp"
    }
  }
}
```

Connecting opens a LandData page where you approve access. No account or password is needed.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_auctions` | Search active court auctions by region, property type, price, area, failed rounds, sale date, and other conditions. |
| `get_auction_detail` | Get details of one court auction, including sale history, tenants, and registered rights. |
| `search_public_sales` | Search active Onbid public sales by region, property type, price, failed rounds, bidding period, and other conditions. |
| `get_public_sale_detail` | Get details of one Onbid public sale, including upcoming bidding rounds, area, notice, and location. |
| `calc_bid_cost` | Estimate acquisition tax, eviction, and housing bond costs on top of a winning auction bid. |
| `get_court_schedule` | Get the court auction schedule by date and court, with listing counts and bidding times. |
| `get_sale_stats` | Get the number of court auction cases filed and properties sold this year and last year, nationwide or by province. |
| `analyze_auction_rights` | Summarize the rights on an auction property, including rights a buyer may assume, tenant priority, and estimated distributions, for reference only. |
| `get_bid_price_reference` | Show up to five similar past auction sales and the minimum prices around the current round. |
| `get_area_profile` | Get nearby schools, transit, businesses, and neighborhood statistics around a location. |
| `search_development_plans` | Find development zones and planned rail and road projects near a location or in a region. |
| `get_land_info` | Get land details for a parcel, including category, area, official land prices, zoning, and any active auctions. |
| `search_apartments` | Search apartment complexes and see their recent transactions, official prices, and active auctions. |
| `search_real_transactions` | Summarize actual sale and rental prices in a district by property type, with recent sales. |
| `search_upcoming_auctions` | Find upcoming auctions whose sale dates have not been announced yet. |
| `search_redevelopment_auctions` | Find active auctions and public sales in redevelopment and reconstruction zones. |

## Docs

- Website: https://www.landata.co.kr
- MCP server: https://mcp.landata.co.kr/mcp

Logo is the LandData logo provided by LandData.

## License

MIT
