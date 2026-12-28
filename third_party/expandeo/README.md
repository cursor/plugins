# Expandeo.com

Cursor plugin that connects agents to [Expandeo.com](https://www.expandeo.com/agentic-shopping) through Expandeo.com's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Expandeo.com is a price comparison service for e-shops in 22 countries in Europe and in the United States. Connect it to your AI assistant and ask: search products by name, model, brand or barcode (EAN), filter by price, e-shop, brand, size or color, see offers sorted from the cheapest (incl. price per kg, liter or piece), compare products, find cheaper alternatives and check the price history to see if the current price is a good deal. Prices come from e-shop feeds, usually updated daily; links lead to the e-shop. Sorted by price, never by payment from e-shops. Free, read-only, no account.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Expandeo.com** and click Install.

Or run `/add-plugin expandeo`.

## MCP

```json
{
  "mcpServers": {
    "expandeo": {
      "type": "http",
      "url": "https://mcp.expandeo.com"
    }
  }
}
```

Expandeo.com's tools are public and read-only, so there is no sign-in, client ID or API key to configure.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Search | Find products by name, model, brand or barcode and see which e-shops sell them, cheapest first. | `search_products`, `get_product` |
| Compare | Find similar products, compare products side by side, and check a product's price history. | `get_similar_products`, `compare_products`, `get_price_history` |

## Docs

- Website: https://www.expandeo.com/agentic-shopping
- Server URL: https://mcp.expandeo.com

Logo is the Expandeo.com logo from the vendor's plugin submission.

## License

MIT
