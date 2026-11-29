# Scalable Capital

Cursor plugin that connects agents to [Scalable Capital](https://scalable.capital/), the European broker and bank, through Scalable's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server (Scalable MCP, part of Agentic Investing).

Explore your holdings, cash, transactions, and Overnight and Fixed-Term accounts; research securities with quotes, charts, and news; manage watchlists, price alerts, and portfolio groups; and prepare buy or sell orders and savings plans that you review and explicitly confirm before anything is submitted.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Scalable Capital**.
3. Click **Install**, then complete the Scalable sign-in prompt, approve the two-factor request on your trusted device, and authorise the connection.

Or run `/add-plugin scalable-capital` in chat.

In Grok Bot, open **Settings → Plugins**, install **Scalable Capital**, and complete the same Scalable sign-in.

## MCP

```json
{
  "mcpServers": {
    "scalable-capital": {
      "type": "http",
      "url": "https://mcp.scalable.capital/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against Scalable's authorization server at `mcp.scalable.capital`. Cursor registers itself and prompts for Scalable sign-in when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own Scalable credentials plus two-factor authentication, and the connection has at most the MCP access level set on that account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. Scalable's registration endpoint accepts loopback and the allowlisted `www.cursor.com` https callback, rejects custom-scheme URIs, and does not accept loopback and https redirects in one registration, which is why the plugin requires Cursor 3.22.0 or later.

## Before you connect

You need an eligible Scalable account. Scalable MCP supports personal Broker, Overnight, and Fixed-Term accounts; Junior accounts are not supported.

Before the first connection, enable Agentic Investing on the Scalable website under **Profile → Security → Agentic Investing** (this setting is not available in the mobile app) and choose an MCP access level:

- **No access** — the server cannot be used.
- **Read-only** — account, portfolio, and market information only.
- **Limited changes** — also manage watchlists, price alerts, and portfolio groups.
- **Full access** — also savings plans and supported buy and sell orders.

The access level applies to every AI client and every portfolio connected through Scalable MCP, and you can lower it or switch it off at any time. The tools the agent sees are the ones your access level allows.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Account & portfolio | `get_account_profile`, `list_accessible_portfolios`, `get_portfolio_overview`, `get_portfolio_holdings`, `get_portfolio_cash_breakdown`, `list_portfolio_transactions`, `get_transaction_details`, `get_overnight_summary`, `list_overnight_transactions`, `list_fixed_term_accounts`, `get_fixed_term_account` | — |
| Portfolio groups | `list_portfolio_groups`, `get_portfolio_group` | `create_portfolio_group`, `upsert_portfolio_group`, `remove_portfolio_group`, `add_portfolio_group_holdings`, `remove_portfolio_group_holdings` |
| Market data | `search_securities`, `search_derivatives`, `get_security_quote`, `get_security_chart`, `get_security_news` | — |
| Watchlist | `list_watchlist_items` | `add_watchlist_item`, `remove_watchlist_item` |
| Price alerts | `list_price_alerts` | `create_price_alert`, `remove_price_alert` |
| Savings plans | `list_savings_plans`, `get_savings_plan_config` | `preview_savings_plan`, `submit_savings_plan`, `remove_savings_plan` |
| Orders | `list_order_venues` | `preview_buy_order`, `submit_buy_order`, `preview_sell_order`, `submit_sell_order`, `cancel_order` |
| Connection | `ping` | — |

Scalable documents 41 tools at the time of writing. The hosted server is the source of truth for tool names and schemas; see [What can my AI assistant do with the Scalable MCP](https://help.scalable.capital/en/agentic-investing-aac939f8/what-can-my-ai-assistant-do-with-the-scalable-mcp-28d8129c) for the current list. Call `ping` or `get_account_profile` as a read-only smoke test after connecting.

## Notes

- **Orders and savings plans need a preview and a fresh, explicit confirmation.** `preview_buy_order`, `preview_sell_order`, and `preview_savings_plan` only prepare the details, costs, disclosures, and warnings for you to review; nothing is placed until you confirm in a separate step and the agent calls the matching `submit_*` tool. Every order submitted through Scalable MCP must also be confirmed in the Scalable app with 2FA. Scalable's usual checks (account permissions, product eligibility, suitability or appropriateness, order validation, market availability) still apply.
- You are responsible for the decisions and actions taken through your account. Agents can misread instructions or work from incomplete information, so review prices, figures, and proposed actions before relying on them, and only approve a change you intend to make exactly as shown.
- `remove_portfolio_group` and `remove_portfolio_group_holdings` only ungroup holdings; nothing is sold.
- Never share your Scalable password or backup code in a chat, and do not approve a two-factor request you did not start yourself.
- Scalable Capital does not provide investment advice or recommendations; what the agent says about your portfolio or the markets comes from the AI client, not from Scalable.
- Revoke access by disconnecting the plugin in Cursor, or set the MCP access level to **No access** in your Scalable profile to switch off every connected client.

## Docs

- How do I connect to Scalable MCP: https://help.scalable.capital/en/agentic-investing-aac939f8/how-do-i-connect-to-scalable-mcp-75fc6a40
- What can my AI assistant do with the Scalable MCP: https://help.scalable.capital/en/agentic-investing-aac939f8/what-can-my-ai-assistant-do-with-the-scalable-mcp-28d8129c
- Agentic Investing overview: https://de.scalable.capital/en/agentic-investing
- Server URL: https://mcp.scalable.capital/mcp

Logo is Scalable Capital's official app icon, the touch icon published on assets.scalable.capital.

## License

MIT
