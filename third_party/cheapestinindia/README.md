# CheapestInIndia

Cursor plugin that connects agents to [CheapestInIndia](https://www.cheapestinindia.com) through CheapestInIndia's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Shopping search and price tracker for India. Search products across 200+ Indian online stores, see recent price drops, check price history and compare prices. Results appear as product cards with links to the store. Read-only, with no account or sign-in.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **CheapestInIndia**.
3. Click **Install**.

Or run `/add-plugin cheapestinindia` in chat.

## MCP

```json
{
  "mcpServers": {
    "cheapestinindia": {
      "type": "http",
      "url": "https://mcp.cheapestinindia.com/mcp"
    }
  }
}
```

CheapestInIndia does not need a sign-in, client ID or API key. The tools are public and read-only.

## What agents can do

| Category | Tools |
| --- | --- |
| Products | `search_products`, `get_product`, `lookup_product_by_url`, `compare_products`, `render_product_results` |
| Prices | `get_price_history`, `top_price_drops`, `brand_price_drops`, `market_snapshot` |
| Browse | `browse_categories`, `sale_events` |

## Docs

- Website: https://www.cheapestinindia.com
- Server URL: https://mcp.cheapestinindia.com/mcp

Logo is the CheapestInIndia logo from the vendor's plugin submission.

## License

MIT
