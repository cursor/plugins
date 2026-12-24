# Elioplus

Cursor plugin that connects agents to [Elioplus](https://elioplus.com) through Elioplus's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find IT vendors, resellers, MSPs, distributors and channel partners worldwide. Discover public IT tenders, RFQs, partner deals and buyer/supplier profiles through Elioplus and Prometheon. The connector provides read-only access to public B2B technology data without requiring an account or authentication.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Elioplus**.
3. Click **Install**.

Or run `/add-plugin elioplus` in chat.

## MCP

```json
{
  "mcpServers": {
    "elioplus": {
      "type": "http",
      "url": "https://mcp.elioplus.com/mcp"
    }
  }
}
```

Elioplus is a public read-only MCP server with no account or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `get_elioplus_overview` | Describe Elioplus and its product suite from its public pages. |
| `search_elioplus_directory` | Search Elioplus's public directory of IT companies and channel partners. |
| `search_prometheon_tenders` | Search the public tender board of Prometheon, Elioplus's procurement marketplace. |
| `get_prometheon_tender` | Get the full public details of one Prometheon tender. |
| `search_prometheon_companies` | Search the public company directories (buyers or suppliers) on Prometheon. |
| `get_prometheon_company` | Get one public Prometheon company profile. |
| `search_prometheon_partner_deals` | Search Partner-to-Partner Deals on Prometheon. |
| `get_prometheon_partner_deal` | Get the full public details of one Prometheon Partner-to-Partner Deal. |

## Docs

- Website: https://elioplus.com
- Server URL: https://mcp.elioplus.com/mcp

Logo is the Elioplus logo from the vendor's plugin submission.

## License

MIT
