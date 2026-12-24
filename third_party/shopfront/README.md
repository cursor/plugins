# Shopfront

Cursor plugin that connects agents to [Shopfront](https://shopfront.app) through Shopfront's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search 20,000+ op shops, thrift, charity and vintage stores across Australia, New Zealand, the UK, the US and Canada. Check opening hours, find local markets and clothing swaps, plan a sourcing trail, and browse items from Shopfront sellers. Read-only, no account needed.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Shopfront**.
3. Click **Install**.

Or run `/add-plugin shopfront` in chat.

## MCP

```json
{
  "mcpServers": {
    "shopfront": {
      "type": "http",
      "url": "https://shopfront.app/api/mcp"
    }
  }
}
```

Shopfront is a public read-only server. No authentication or sign-in is required.

## What agents can do

| Tool | What it does |
| --- | --- |
| `search_products` | Search live secondhand, vintage, designer and indie products across published Shopfront seller shops and synced Shopify storefronts. |
| `get_product` | Inspect full details for a single product returned by `search_products` or `search_shop_products`. |
| `find_similar_products` | Find visually and stylistically similar active secondhand and vintage products across synced Shopify storefronts. |
| `search_shops` | Search published online Shopfront seller catalogues by shop name, handle or subtitle. |
| `get_shop_summary` | Summarise a published online Shopfront seller shop with display name, bio, live item count and inventory feed links. |
| `search_docs` | Search the Shopfront product documentation at docs.shopfront.app. |
| `get_pricing` | Read current Shopfront subscription plan pricing. |
| `search_shop_products` | Search available products inside one selected published Shopfront shop. |
| `get_shop_product` | Read current public product details within one selected published Shopfront shop. |
| `search_stores` | Search 20,000+ physical secondhand stores, vintage boutiques, charity shops, thrift stores and op shops across AU, NZ, GB, US and CA. |
| `get_store_details` | Read full visit details for a single physical secondhand store or published Shopfront seller store by handle. |
| `search_events` | Search upcoming physical vintage markets, clothing swaps, pop-ups, sample sales and garage sales across AU, NZ, GB, US and CA. |
| `plan_public_sourcing_trail` | Plan an ordered multi-stop secondhand shopping and sourcing trail (2 to 4 stops) in a city across AU, NZ, GB, US or CA. |

## Docs

- Website: https://shopfront.app
- Server URL: https://shopfront.app/api/mcp

Logo is the Shopfront logo from the vendor's plugin submission.

## License

MIT
