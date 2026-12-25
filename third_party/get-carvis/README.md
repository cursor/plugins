# Get Carvis

Cursor plugin that connects agents to [Get Carvis](https://getcarvis.com/) through Get Carvis's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Get Carvis provides free new-car buying intelligence, MSRP research, local dealership discovery, negotiation preparation and itemized quote comparison. Six read-only tools help consumers make informed purchasing decisions. No account or payment required.

## Install

In Cursor, open **Settings -> Plugins**, search for **Get Carvis**, and click **Install**.

Or install via command:

```
/add-plugin get-carvis
```

## MCP

```json
{
  "mcpServers": {
    "get-carvis": {
      "type": "http",
      "url": "https://mcp.getcarvis.com/mcp"
    }
  }
}
```

Get Carvis is a public read-only MCP server with no authentication required, so there is no account or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `review_itemized_quote` | Review a USD vehicle price and separately itemized charges, and return the listed pre-tax dealer total. |
| `compare_itemized_quotes` | Compare two to ten USD quotes, ranking pre-tax totals only when the buyer confirms a common purchase basis and complete non-tax charges. |
| `search_vehicle_catalog` | Filter source-tagged manufacturer MSRP facts and the Carvis vehicle catalog by make, model, trim, year, body type, and more. |
| `analyze_catalog_offer` | Retrieve sourced manufacturer price facts for an exact make, model, trim, and year, and compare them with the buyer's supplied vehicle base price. |
| `plan_dealer_negotiation_work` | Plan contacting up to ten dealerships, with a blank response tracker, an unsent written pre-tax quote request, and an optional follow-up. |
| `find_public_dealerships` | Find up to ten researched public Florida new-car dealership locations for an exact make and selected cities, counties, or ZIP codes. |

## Docs

- Website: https://getcarvis.com/
- MCP Server URL: https://mcp.getcarvis.com/mcp

Logo is the Get Carvis logo from the vendor's plugin submission.

## License

MIT
