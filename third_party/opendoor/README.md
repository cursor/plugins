# Opendoor

Cursor plugin that connects agents to [Opendoor](https://www.opendoor.com) through Opendoor's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Opendoor helps you understand your home value, compare selling options and plan the cost of your next home. Get an estimated home-value range for your U.S. property, compare selling traditionally with selling to Opendoor, and estimate what you could walk away with with either option. Explore how your sale proceeds could fund your next purchase and estimate mortgage rates and monthly payments based on your assumptions. Ask product and process questions with answers from the Opendoor Help Center.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Opendoor**.
3. Click **Install**.

Or run `/add-plugin opendoor` in chat.

## MCP

```json
{
  "mcpServers": {
    "opendoor": {
      "type": "http",
      "url": "https://ai.opendoor.com/api/mcp/grok"
    }
  }
}
```

Opendoor's server needs no sign-in, API key or client ID. Its tools are public and read-only.

## What agents can do

| Category | Tools |
| --- | --- |
| Help | `help` |
| Home search | `property_search_url` |
| Home value | `resolve_address`, `home_value` |
| Selling | `home_sale`, `compare_selling_options` |
| Mortgage | `mortgage_rate`, `mortgage_payment` |
| Planning a move | `compare_move` |

## Docs

- Website: https://www.opendoor.com
- Server URL: https://ai.opendoor.com/api/mcp/grok

Logo is the Opendoor logo from the vendor's plugin submission.

## License

MIT
