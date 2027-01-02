# billigxxl

Cursor plugin that connects agents to [billigxxl](https://billigxxl.de) through billigxxl's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

billigxxl is a price comparison website for shoppers in Germany. The connector searches products, compares prices from many merchants including shipping, and shows product details. Answers are in German, prices in euros. It is read-only and needs no sign-in. billigxxl does not sell anything itself and may earn a commission when a user buys through a partner link.

## Install

Open Cursor Settings -> Plugins, search for **billigxxl**, and click **Install**. Or run:

```
/add-plugin billigxxl
```

## MCP

```json
{
  "mcpServers": {
    "billigxxl": {
      "type": "http",
      "url": "https://billigxxl.de/mcp"
    }
  }
}
```

billigxxl is a public MCP server. No sign-in required.

## What agents can do

### Products and prices

| Tool | Description |
| --- | --- |
| `search` | Search for physical products in the billigxxl catalog. |
| `fetch` | Read one product by its exact product ID, with a link to its billigxxl page. |
| `preisvergleich` | Compare merchant offers for one product, with item price, shipping, total price, condition, and availability. |

## Docs

- Website: https://billigxxl.de
- MCP server: https://billigxxl.de/mcp

Logo is the billigxxl logo from the vendor's plugin submission.

## License

MIT
