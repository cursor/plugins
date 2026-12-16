# MoneyCoach

Cursor plugin that connects agents to [MoneyCoach](https://moneycoach.ai) through MoneyCoach's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Securely connect your bank accounts in the EU and US with MoneyCoach. Ask about your own spending, bills, budgets, savings goals and net worth through 12 read-only tools.

The connector reads the signed-in user's MoneyCoach cloud copy. It cannot add, change or delete data, move money, or place investment trades. Payee names and transaction notes are optional and off by default. Users can delete the cloud copy and revoke assistant access in the app.

Requires the MoneyCoach app, a MoneyCoach account, Premium Max and the cloud copy enabled.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **MoneyCoach**.
3. Click **Install**, then complete the MoneyCoach sign-in prompt.

Or run `/add-plugin moneycoach` in chat.

## MCP

```json
{
  "mcpServers": {
    "moneycoach": {
      "type": "http",
      "url": "https://mcp.moneycoach.ai/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through MoneyCoach sign-in at `mcp.moneycoach.ai`. MoneyCoach supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own MoneyCoach account.

## What agents can do

| Category | Tools |
| --- | --- |
| Accounts and net worth | `list_accounts`, `get_account_details`, `get_net_worth` |
| Transactions and spending | `search_transactions`, `get_spending_summary`, `get_cash_flow` |
| Budgets and goals | `list_budgets`, `get_budget_details`, `list_goals`, `get_goal_details` |
| Bills and subscriptions | `list_subscriptions`, `get_upcoming_bills` |

## Docs

- Website: https://moneycoach.ai
- Server URL: https://mcp.moneycoach.ai/mcp

Logo is the MoneyCoach logo from the vendor's plugin submission.

## License

MIT
