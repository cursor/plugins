# iOutlet

Cursor plugin that connects agents to [iOutlet](https://ioutlet.pt/en/) through iOutlet's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search iOutlet's catalogue of refurbished phones, laptops, tablets and smartwatches. Filter by model, price and cosmetic grade, then open a product to see its specifications, stock, warranty and link. Covers shops for 22 European countries. Read-only, no account needed. Purchases happen on the iOutlet website.

## Install

Open Cursor Settings -> Plugins, search for **iOutlet**, and click **Install**. Or run:

```
/add-plugin ioutlet
```

## MCP

```json
{
  "mcpServers": {
    "ioutlet": {
      "type": "http",
      "url": "https://ioutlet.pt/mcp"
    }
  }
}
```

iOutlet works without sign-in. It also supports OAuth sign-in.

## What agents can do

### Catalogue

| Tool | Description |
| --- | --- |
| `search_products` | Search refurbished products, with each one's name, price, stock state, and link. |
| `get_product` | Get one product's price, stock, description, and link. |
| `list_categories` | List the store's product categories for filtering a search. |
| `list_commerce_collections` | List new arrivals, best sellers, verified price drops, and need-based selections. |

## Docs

- Website: https://ioutlet.pt/en/
- MCP server: https://ioutlet.pt/mcp

Logo is the iOutlet logo from the vendor's plugin submission.

## License

MIT
