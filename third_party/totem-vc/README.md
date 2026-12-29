# Totem VC

Cursor plugin that connects agents to [Totem VC](https://totemvc.com) through Totem VC's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect Totem to Grok to securely query your portfolio, deals, funds, LPs, company financials, valuations, transactions, cap tables, interactions, notes, news, and other fund data using natural language. Access is authenticated through your Totem account.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Totem VC**.
3. Click **Install**, then complete the Totem VC sign-in prompt.

Or run `/add-plugin totem-vc` in chat.

## MCP

```json
{
  "mcpServers": {
    "totem-vc": {
      "type": "http",
      "url": "https://mcp.totemvc.com"
    }
  }
}
```

Totem VC supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Category | Tools |
| --- | --- |
| Companies | `find_company`, `get_company_about`, `get_company_tags`, `get_company_news`, `get_company_interactions`, `get_company_deal`, `get_company_coinvestments` |
| Company financials | `get_company_financials`, `get_company_valuations`, `get_company_transactions`, `get_company_captable` |
| Company notes | `get_company_notes`, `create_company_note`, `update_company_note`, `delete_company_note` |
| Deals | `get_deals`, `get_deal_fields`, `create_deal`, `update_deal`, `delete_deal` |
| Funds and portfolio | `get_funds`, `get_fund`, `get_portfolio`, `get_portfolio_captable`, `get_portfolio_transactions`, `get_portfolio_valuations` |
| LPs | `get_lps`, `get_lp_interactions`, `get_lp_transactions`, `get_lp_notes`, `create_lp_note`, `update_lp_note`, `delete_lp_note` |
| People | `find_person`, `get_person_about`, `get_person_interactions`, `get_person_deals`, `get_person_coinvestments`, `get_person_lps`, `get_person_notes`, `create_person_note`, `update_person_note`, `delete_person_note` |
| Timeline | `get_timeline` |

## Docs

- Website: https://totemvc.com
- Server URL: https://mcp.totemvc.com

Logo is the Totem VC logo from the vendor's plugin submission.

## License

MIT
