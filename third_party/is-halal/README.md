# Is Halal

Cursor plugin that connects agents to [Is Halal](https://is-halal.com) through Is Halal's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Is Halal tells you whether a food, drink or cosmetic product is halal for your school of thought (Hanafi, Shafi'i, Maliki, Hanbali), by barcode, product name or a pasted ingredient list. It explains E-numbers and ingredients, shows where the schools differ, finds certified halal restaurants, takeaways and butchers, and gives today's zakat nisab. Every answer links to the full page on is-halal.com. Read-only and no sign-in: nothing can be bought, changed or deleted.

## Install

In Cursor, open **Settings -> Plugins**, search for **Is Halal**, and click **Install**. You can also run `/add-plugin is-halal`.

## MCP

```json
{
  "mcpServers": {
    "is-halal": {
      "type": "http",
      "url": "https://api.is-halal.com/mcp"
    }
  }
}
```

The server uses Streamable HTTP and is public and read-only. There is no sign-in, API key or client ID to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `check_product` | Check whether a food, drink or cosmetic product is halal by barcode for a school of thought. |
| `search_products` | Find products by name or brand with their halal verdict and barcode. |
| `find_halal_alternatives` | Find halal alternatives for a product given by barcode. |
| `check_ingredients` | Check a pasted ingredient list for haram or doubtful ingredients for a school of thought. |
| `explain_ingredient` | Explain an ingredient or E-number and its halal status across schools of thought. |
| `find_halal_places` | Find halal restaurants, takeaways and shops near a UK town, area or postcode. |
| `compare_schools` | Compare where Islamic schools of thought differ on food ingredients. |
| `get_zakat_nisab` | Get today's zakat nisab in GBP by gold and silver prices. |

## Docs

- Website: https://is-halal.com
- MCP server URL: https://api.is-halal.com/mcp

Logo is the Is Halal logo from the vendor's plugin submission.

## License

MIT
