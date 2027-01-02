# Clazar

Cursor plugin that connects agents to [Clazar](https://clazar.io) through Clazar's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Track cloud marketplace offers, contracts, revenue and co-sell on AWS, Azure and Google Cloud.

## Install

Open Cursor Settings -> Plugins, search for **Clazar**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin clazar
```

## MCP

```json
{
  "mcpServers": {
    "clazar": {
      "type": "http",
      "url": "https://mcp.clazar.io"
    }
  }
}
```

Clazar requires OAuth sign-in with a Clazar account.

## What agents can do

| Tool | Description |
| --- | --- |
| `clazar_search_listings` | Search your product listings on AWS, Azure, Google Cloud, Snowflake, and Oracle marketplaces. |
| `clazar_search_offers` | Search private offers on AWS, Azure, Google Cloud, and Oracle marketplaces. |
| `clazar_search_reseller_offers` | Search offers extended to resellers and channel partners on AWS, Azure, and Google Cloud. |
| `clazar_search_contracts` | Search marketplace contracts, subscriptions, and entitlements on AWS, Azure, and Google Cloud. |
| `clazar_search_metering` | Search received or reported usage metering records on AWS, Azure, and Google Cloud. |
| `clazar_search_datasets` | Search booking, revenue, disbursement, usage, tax, and customer data for one cloud or across clouds. |
| `clazar_search_cosell` | Search co-sell opportunities on AWS, Azure, and Google Cloud. |
| `clazar_search_funding_requests` | Search AWS funding requests and funding wallets. |
| `clazar_search_companies` | Search the prospects and customers in your Clazar account. |
| `clazar_search_contacts` | Search the buyer-side and internal contacts in your Clazar account. |
| `clazar_search_partner_contacts` | Search the AWS, Microsoft, and Google reps you have worked with on co-sell opportunities. |
| `clazar_search_integrations` | List your integrations and their connection health. |
| `clazar_get_entity_definition` | Look up the fields, filters, and values available for a type of Clazar record. |
| `clazar_aws_partner_central_agent` | Ask AWS's Partner Central agent about your AWS co-sell, funding, and Marketplace records. It can also change records after you approve. |

## Docs

- Website: https://clazar.io
- MCP server: https://mcp.clazar.io

Logo is the Clazar logo provided by Clazar.

## License

MIT
