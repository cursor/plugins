# ASINRating

Cursor plugin that connects agents to [ASINRating](https://www.asinrating.com) through ASINRating's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

ASINRating is a read-only MCP connector that gives AI agents structured Amazon shopping intelligence: Top-100 BSR rankings, product profiles, price and price-change history, category briefs, and side-by-side comparisons across core subcategories. Fact-only and neutral - it helps users research, compare, and decide without steering them toward any specific seller. No authentication required.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **ASINRating**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin asinrating` in chat.

## MCP

```json
{
  "mcpServers": {
    "asinrating": {
      "type": "http",
      "url": "https://asinrating.com/mcp"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. ASINRating's server answers without sign-in, so there is nothing to configure. If ASINRating adds sign-in later, Cursor prompts for it when the plugin connects.

## What agents can do

| Category | Tools |
| --- | --- |
| Categories and rankings | `list_categories`, `get_top100`, `get_sub_category_brief` |
| Products | `search_products`, `get_product`, `compare_products`, `request`, `scrap_page` |
| Prices | `get_price`, `get_price_change` |
| Brands | `get_brand` |

## Docs

- Website: https://www.asinrating.com
- Server URL: https://asinrating.com/mcp

Logo is the ASINRating logo from the vendor's plugin submission.

## License

MIT
