# ImportYeti

Cursor plugin that connects agents to [ImportYeti](https://www.importyeti.com/) through ImportYeti's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search US and Mexico customs shipment data. Find a company's overseas suppliers, the top importers or exporters of a product, and shipment-level bill of lading and customs declaration details. Read-only. Sign in with an ImportYeti account that has API credits. Docs: https://www.importyeti.com/mcp

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **ImportYeti**.
3. Click **Install**, then complete the ImportYeti sign-in prompt.

Or run `/add-plugin importyeti` in chat.

## MCP

```json
{
  "mcpServers": {
    "importyeti": {
      "type": "http",
      "url": "https://data.importyeti.com/mcp"
    }
  }
}
```

ImportYeti supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own ImportYeti account.

## What agents can do

### US Imports

| Tool | Description |
| --- | --- |
| `search_companies` | Search US importing companies |
| `get_company` | Get details for a US importing company |
| `search_suppliers` | Search overseas suppliers |
| `get_supplier` | Get details for an overseas supplier |
| `get_us_import_bol` | Get a US import bill of lading |
| `top_us_importers` | List top US importers |
| `top_overseas_suppliers` | List top overseas suppliers |
| `top_companies_by_product` | List top importing companies for a product |
| `top_suppliers_by_product` | List top suppliers for a product |
| `us_import_values` | Get US import values |
| `power_query_us_import` | Run an advanced query on US import shipments |

### US Exports

| Tool | Description |
| --- | --- |
| `search_us_export_companies` | Search US export companies |
| `search_us_export_suppliers` | Search US export suppliers |
| `get_us_export_bol` | Get a US export bill of lading |
| `top_us_export_companies` | List top US export companies |
| `power_query_us_export` | Run an advanced query on US export shipments |

### Mexico Imports

| Tool | Description |
| --- | --- |
| `search_mx_import_companies` | Search Mexico import companies |
| `search_mx_import_suppliers` | Search Mexico import suppliers |
| `get_mx_import_company` | Get details for a Mexico import company |
| `get_mx_import_supplier` | Get details for a Mexico import supplier |
| `get_mx_import_declaration` | Get a Mexico import customs declaration |
| `top_mx_import_companies` | List top Mexico import companies |
| `top_mx_import_suppliers` | List top Mexico import suppliers |
| `top_mx_import_brokers` | List top Mexico import customs brokers |
| `power_query_mx_import` | Run an advanced query on Mexico import shipments |

### Mexico Exports

| Tool | Description |
| --- | --- |
| `search_mx_export_companies` | Search Mexico export companies |
| `search_mx_export_suppliers` | Search Mexico export suppliers |
| `get_mx_export_company` | Get details for a Mexico export company |
| `get_mx_export_supplier` | Get details for a Mexico export supplier |
| `get_mx_export_declaration` | Get a Mexico export customs declaration |
| `top_mx_export_companies` | List top Mexico export companies |
| `top_mx_export_suppliers` | List top Mexico export suppliers |
| `top_mx_export_brokers` | List top Mexico export customs brokers |
| `power_query_mx_export` | Run an advanced query on Mexico export shipments |

### Help

| Tool | Description |
| --- | --- |
| `get_faq` | Read frequently asked questions |

## Docs

- Website: https://www.importyeti.com/
- Server URL: https://data.importyeti.com/mcp

Logo is the ImportYeti logo from the vendor's plugin submission.

## License

MIT
