# MaxRewards

Cursor plugin that connects agents to [MaxRewards](https://maxrewards.com) through MaxRewards's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect your MaxRewards account to ask about your credit cards, spending by category, upcoming bills, expiring card-linked offers, statement credits, points value, and subscriptions. Read-only.

## Install

In Cursor, open **Settings -> Plugins**, search for **MaxRewards**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin maxrewards
```

## MCP

```json
{
  "mcpServers": {
    "maxrewards": {
      "type": "http",
      "url": "https://mcp.maxrewards.com/mcp"
    }
  }
}
```

MaxRewards supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own MaxRewards account.

## What agents can do

| Tool |
| --- |
| `maxrewards_find_offers` |
| `maxrewards_find_transactions` |
| `maxrewards_get_account_overview` |
| `maxrewards_get_credit_scores` |
| `maxrewards_get_missed_value` |
| `maxrewards_get_offer_savings` |
| `maxrewards_get_points_balances` |
| `maxrewards_get_spending_summary` |
| `maxrewards_get_weekly_insights` |
| `maxrewards_list_benefits_and_credits` |
| `maxrewards_list_card_earning_rates` |
| `maxrewards_list_cards` |
| `maxrewards_list_receipts` |
| `maxrewards_list_recurring_charges` |
| `maxrewards_rank_cards_for_purchase` |
| `maxrewards_search_help_center` |

## Docs

- Website: https://maxrewards.com
- MCP Server: https://mcp.maxrewards.com/mcp

Logo is the MaxRewards logo from the vendor's plugin submission.

## License

MIT
