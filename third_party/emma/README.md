# Emma

Cursor plugin that connects agents to [Emma](https://emma-app.com/features/ai-integrations) through Emma's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask Emma about your accounts, spending, budgets, subscriptions and savings. Connect your Emma account to get read-only answers based on your financial data. Available with Emma Plus, Pro and Ultimate, including eligible free trials.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Emma** and click Install.
3. Complete the Emma sign-in prompt.

Or run `/add-plugin emma`.

## MCP

```json
{
  "mcpServers": {
    "emma": {
      "type": "http",
      "url": "https://mcp.emma-app.com/mcp"
    }
  }
}
```

Emma supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Emma account and approves read-only access on the consent screen.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Accounts and balances | Read connected accounts, Emma account details, balance history and true balance | `list_accounts`, `get_emma_account`, `get_balance_history`, `get_true_balance`, `get_deposits_and_activity` |
| Spending and transactions | Search transactions and read spending, groups and recurring payments | `search_transactions`, `get_spending`, `get_groups`, `list_recurring_payments` |
| Budgets, goals and savings | Read budgets, goals, savings, investments and quests | `get_budgets`, `list_goals`, `get_savings`, `get_investments`, `get_quests` |
| Credit and protection | Read credit, rent reporting and data breach information | `get_credit`, `get_rent_reporting`, `get_data_breaches` |
| Help | Search supported banks and Emma help articles | `search_supported_banks`, `search_help_articles`, `get_help_article` |

## Docs

- Website: https://emma-app.com/features/ai-integrations
- Server URL: https://mcp.emma-app.com/mcp

Logo is the Emma logo from the vendor's plugin submission.

## License

MIT
