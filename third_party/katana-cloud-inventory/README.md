# Katana Cloud Inventory

Cursor plugin that connects agents to [Katana Cloud Inventory](https://katanamrp.com) through Katana's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Bring your whole Katana account into Grok and run inventory, orders and production in plain language. Get the reports you’d otherwise build in a spreadsheet: true cost per order, what to reorder and when. Turn order emails, supplier quotes and photos of production sheets into orders. Set up products from your website and BOMs from drawings or CAD files. Make bulk changes, like a catalogue restructure, in one go. Sign in with your Katana account.

## Install

In Cursor, open **Settings -> Plugins**, search for **Katana Cloud Inventory**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin katana-cloud-inventory`.

## MCP

```json
{
  "mcpServers": {
    "katana-cloud-inventory": {
      "type": "http",
      "url": "https://mcp.katanamrp.com"
    }
  }
}
```

Katana Cloud Inventory supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `analytics-tables` | List available analytics tables in Katana. |
| `analytics-query` | Run read-only analytics queries over Katana data. |
| `api-read` | Read Katana resources such as products, materials, inventory, sales orders, purchase orders, and manufacturing orders. |
| `api-write` | Create or update Katana resources through the Katana API. |
| `list-endpoints` | List available Katana API endpoints. |
| `search-endpoints` | Search Katana API endpoints by keyword. |
| `get-endpoint` | Get schema and details for a Katana API endpoint. |
| `get-guide` | Retrieve Katana workflow and usage guides. |
| `search-help-center` | Search the Katana Help Center documentation. |
| `report-feedback` | Submit feedback about the Katana MCP integration. |

## Docs

- Website: https://katanamrp.com
- MCP server: https://mcp.katanamrp.com

Logo is the Katana Cloud Inventory logo from the vendor's plugin submission.

## License

MIT
