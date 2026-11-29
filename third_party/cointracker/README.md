# CoinTracker

Cursor plugin that connects agents to [CoinTracker](https://www.cointracker.com), the crypto portfolio and tax tracker, through CoinTracker's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Track the signed-in user's crypto portfolio across connected exchanges and wallets, search transaction history, review tax-year summaries, realized gains and losses, and the disposals behind them, surface tax-loss harvesting opportunities, check which accounts have sync problems, and add wallets to the CoinTracker account by public address.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **CoinTracker**.
3. Click **Install**, then complete the CoinTracker sign-in prompt and authorize data access.

Or run `/add-plugin cointracker` in chat.

## MCP

```json
{
  "mcpServers": {
    "cointracker": {
      "type": "http",
      "url": "https://mcp.cointracker.com/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against CoinTracker's authorization server at `login.cointracker.com`. Cursor registers itself and prompts for CoinTracker sign-in when the plugin connects, so there is no API key or client ID to configure. The server advertises the `mcp:read` and `mcp:write` scopes. Each user signs in with their own CoinTracker account, and the connection only reaches that user's data. CoinTracker recommends being signed in to CoinTracker in the same browser before you authorize.

## Before you connect

You need a CoinTracker account. The connection is available on every plan and is free while in beta; what the agent can read depends on the plan:

- **Free plan:** connected wallets and exchanges with balances, last sync, sync errors, and balance mismatches; add a wallet by public address; search transactions (up to five pages of about 50); the current-year tax headline (net capital gain, short- versus long-term split, income by category); and the top five gains or losses behind a tax year.
- **Base and higher:** also total portfolio value and trailing performance (week, month, three months, year, five years), and the details behind the tax summary: proceeds, cost basis, the individual disposals, and realized gains over time.
- **Prime and higher:** also a per-asset portfolio breakdown and tax-loss harvesting opportunities.

Upgrades happen in the CoinTracker web app, not through the agent.

## What agents can do

| Area | What the agent can do |
| --- | --- |
| Portfolio | Total value and top holdings across wallets and exchanges, a position's cost basis and unrealized gain or loss, trailing performance |
| Transactions | Search history by account, asset, date range, or type; get full detail on a transaction or hash |
| Taxes | Tax-year summary with net capital gain, short- versus long-term split, and income by category |
| Gains and losses | Realized gains, proceeds, cost basis, or fees by day, week, month, quarter, or year, plus the individual disposals behind a year |
| Tax-loss opportunities | Unrealized-loss positions grouped by asset and wallet (information, not tax advice) |
| Account health | Which accounts have sync problems or balance mismatches, and what to review before trusting the numbers |
| Help center | Search CoinTracker's help center |
| Account changes | Add a wallet by its public address and start syncing it (the only write, behind `mcp:write`) |

CoinTracker's ChatGPT app listing names nine tools at the time of writing: `get_portfolio`, `get_connected_accounts`, `search_transactions`, `get_tax_summary`, `aggregate_tax_metrics`, `search_tax_disposals`, `get_tax_loss_opportunities`, `search_help_center`, and `add_wallet_addresses`. The hosted server is the source of truth for tool names and schemas; it requires sign-in before listing tools. Call `get_connected_accounts` as a read-only smoke test after connecting.

## Notes

- "Manage your account" means adding wallets. CoinTracker documents that the only change the connection can make is adding a wallet by public address; no tool can move, send, swap, or withdraw crypto or funds, request private keys, place trades, or change account settings or billing.
- Answers reflect the latest synced CoinTracker data, not the live blockchain or exchange. Re-sync accounts in CoinTracker if numbers look stale.
- Long histories and ranked results can be cut off. Name the wallet, asset, or timeframe you care about, and paginate rather than asking for full-history tallies; for a complete history use the CSV export in the web app.
- Tax questions without a timeframe return the current filing year.
- Access rolls out per user. If the plugin connects but no tools appear, CoinTracker says to reconnect and check back later.
- Rate limits apply, and responses can be slower at busy times.
- Nothing the agent returns is tax or investment advice. Double-check anything you would act on.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Connect CoinTracker to your AI client: https://support.cointracker.com/hc/en-us/articles/51001183609361-Connect-CoinTracker-to-your-AI-client
- What you can do with CoinTracker in your AI client: https://support.cointracker.com/hc/en-us/articles/51005683144465-What-you-can-do-with-CoinTracker-in-your-AI-client
- Free plan vs paid subscription in your AI client: https://support.cointracker.com/hc/en-us/articles/51001191179793-Using-your-AI-client-with-a-free-CoinTracker-plan-vs-paid-subscription
- Troubleshoot your AI client connection: https://support.cointracker.com/hc/en-us/articles/51001183693201-Troubleshoot-your-AI-client-connection
- CoinTracker MCP overview: https://www.cointracker.com/mcp
- Server URL: https://mcp.cointracker.com/mcp

Logo is CoinTracker's official app-store icon, the white mark on a near-black square.

## License

MIT
