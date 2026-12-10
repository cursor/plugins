# FYN

Cursor plugin that connects agents to [FYN](https://fyn.fyi) through FYN's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

FYN is a read-only personal finance assistant for your household. Connect once and the agent can see your real budgets, bills, subscriptions, net worth, and bank transactions (Plaid on Pro), plus receipt line items from forwarded email receipts and scans. Ask "can I afford this?" before you buy, compare spending month to month, and draft refund or claim letters for you to send. FYN never moves money.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **FYN**.
3. Click **Install**, then complete the FYN sign-in prompt.

Or run `/add-plugin fyn` in chat.

## MCP

```json
{
  "mcpServers": {
    "fyn": {
      "type": "http",
      "url": "https://mcp.fyn.fyi"
    }
  }
}
```

Auth is OAuth with PKCE through FYN sign-in at `api.fyn.fyi`. FYN supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own FYN account. Access is revocable anytime.

## What agents can do

| Category | Tools |
| --- | --- |
| Balances and net worth | `get_account_balance`, `get_all_balances`, `get_net_worth`, `get_net_worth_history`, `get_portfolio_summary`, `get_holdings`, `get_credit_cards` |
| Spending and transactions | `get_recent_transactions`, `get_transaction_sum`, `get_spending_breakdown`, `analyze_discretionary_spending`, `compare_periods`, `get_cashflow_summary`, `get_savings_rate`, `search_finances`, `list_categories`, `get_category_rules`, `get_merchants`, `get_businesses` |
| Budgets, bills, and subscriptions | `get_budget_status`, `get_categories_over_budget`, `get_upcoming_bills`, `get_subscriptions`, `get_subscription_total`, `check_affordability`, `get_goals`, `get_alerts` |
| Receipts and prices | `get_receipt_spending`, `search_receipt_items`, `get_price_history`, `get_grocery_staples`, `get_price_adjustments`, `get_money_back`, `get_trip_summary`, `get_cost_of_living` |
| Claims and splits | `draft_claim`, `split_bill`, `get_open_splits` |
| Playbook and household | `get_optimization_playbook`, `get_playbook_notes`, `save_playbook_note`, `propose_playbook_cleanup`, `get_household_context`, `save_household_context` |

## Docs

- Website: https://fyn.fyi
- Server URL: https://mcp.fyn.fyi

Logo is the FYN logo from the vendor's plugin submission.

## License

MIT
