# Scalable Capital

Cursor plugin that connects agents to [Scalable Capital](https://scalable.capital) through Scalable Capital's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Explore your Scalable portfolio. Review and confirm supported orders in chat, then approve them in the Scalable app.

Agentic Investing connects your Scalable account to Grok or Grok Bot once you have authorised it. Grok or Grok Bot can then view account information and place orders. AI makes mistakes. Scalable Capital does not review or monitor Grok or Grok Bot and does not provide investment advice. Grok’s and Grok Bot’s responses and actions are subject exclusively to the terms of xAI. You bear the risks of investing.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Scalable Capital**.
3. Click **Install**, then complete the Scalable Capital sign-in prompt.

Or run `/add-plugin scalable-capital` in chat.

## MCP

```json
{
  "mcpServers": {
    "scalable-capital": {
      "type": "http",
      "url": "https://mcp.scalable.capital/mcp"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration against Scalable Capital's authorization server at `mcp.scalable.capital` (`openid`, `profile`, `offline_access`). Cursor discovers the protected-resource metadata and prompts for Scalable Capital sign-in when the plugin connects — there is no API key or client ID to configure.

## Before you connect

You need a Scalable Capital account with **Agentic Investing** enabled. Open the Scalable Capital **web app** (not the mobile app), go to **Profile → Security → Agentic Investing**, enable access, and pick an access level:

- **Read-only** — inspect portfolios, holdings, cash, savings accounts, transactions, market data, and news.
- **Limited access** — everything in Read-only, plus managing watchlists, price alerts, and portfolio groups.
- **Full access** — everything in Limited access, plus creating/updating/removing savings plans and placing or cancelling buy and sell orders.

Your chosen access level applies across every connected AI assistant. If you change it later, sign out and reconnect so the tool list updates.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Account & portfolios | Account profile, accessible broker portfolios, portfolio overview and returns, holdings (including crypto), cash/buying-power/credit breakdown, and transaction history and details |
| Savings accounts | Overnight savings summary and transactions, and Fixed-Term account list and details |
| Market data & news | Search securities and derivatives, quotes, historical price charts, and localized security news summaries (`en_US`, `de_DE`) |
| Watchlists, alerts & groups | *(Limited access or higher)* View, add, and remove watchlist items and price alerts; create, update, remove, and organize portfolio groups |
| Savings plans | *(Full access)* List savings plans, inspect configuration defaults, preview and submit savings-plan changes, and remove savings plans |
| Trading | *(Full access)* List order venues, preview and submit buy/sell orders, and cancel broker orders |

The hosted runtime is the source of truth for tool names and schemas.

## Notes

- **You are responsible for every order and savings-plan change.** Keep your account on **Read-only** unless you want an agent to edit watchlists/alerts/groups or submit trades and savings plans, and review every order or savings-plan preview carefully before approving submission.
- Third-party AI outputs are for information only and are not investment advice from Scalable Capital.
- Revoke access at any time in the Scalable Capital web app under **Profile → Security → Agentic Investing**, or disconnect the plugin in Cursor.

## Docs

- Scalable Capital: https://scalable.capital
- Scalable MCP overview: https://help.scalable.capital/en/agentic-investing-aac939f8/what-can-my-ai-assistant-do-with-the-scalable-mcp-28d8129c
- Server URL: https://mcp.scalable.capital/mcp

Logo is Scalable Capital's official mark, from the verified `@ScalableCapital` GitHub organization.

## License

MIT
