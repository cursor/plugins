# GroceryPulse

Cursor plugin that connects agents to [GroceryPulse](https://grocerypulse.ca) through GroceryPulse's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Compares a grocery list across Canadian chains in 16 cities (all 10 provincial capitals), with dated prices, coverage and links to each store's own product pages. Give it a list as written, in English or French, with a city or the first three characters of a postal code. It names the cheapest store only when every compared item has a recent price at two or more chains and the lead is clear; otherwise it says why. Read-only: no account, cart or payment.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **GroceryPulse**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin grocerypulse` in chat.

## MCP

```json
{
  "mcpServers": {
    "grocerypulse": {
      "type": "http",
      "url": "https://grocerypulse.ca/api/shopper/mcp"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. GroceryPulse's server answers without sign-in, so there is nothing to configure. If GroceryPulse adds sign-in later, Cursor prompts for it when the plugin connects.

## What agents can do

| Category | Tools |
| --- | --- |
| Plan a grocery order | `plan_grocery_order` |
| Catalog | `get_grocery_catalog` |
| Compare prices | `compare_grocery_list` |

## Docs

- Website: https://grocerypulse.ca
- Server URL: https://grocerypulse.ca/api/shopper/mcp

Logo is the GroceryPulse logo from the vendor's plugin submission.

## License

MIT
