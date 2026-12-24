# Reland

Cursor plugin that connects agents to [Reland](https://reland.com.br/en/ai-apps) through Reland's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search rural properties for sale or lease in Brazil: farms, small farms and rural land. Compare two to four listings side by side, check the average asking price per hectare in a city or region, and get a link to list your own property. Results come from published Reland listings, with photo, price, area, city and a link to the full listing.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Reland**.
3. Click **Install**.

Or run `/add-plugin reland` in chat.

## MCP

```json
{
  "mcpServers": {
    "reland": {
      "type": "http",
      "url": "https://mcp.reland.com.br/mcp"
    }
  }
}
```

No sign-in or API key is required. Reland's MCP server is public and read-only.

## What agents can do

| Category | Tools |
| --- | --- |
| Property search | `search_properties`, `get_property`, `compare_properties` |
| Land prices | `get_land_price` |
| List a property | `start_listing` |

## Docs

- Website: https://reland.com.br/en/ai-apps
- Server URL: https://mcp.reland.com.br/mcp

Logo is the Reland logo from the vendor's plugin submission.

## License

MIT
