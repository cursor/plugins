# Bilance

Cursor plugin that connects agents to [Bilance](https://bilanceapp.com) through Bilance's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Bilance is a personal finance app that syncs your bank accounts and sorts your spending into categories, budgets, recurring payments, and net worth. Its MCP server lets the agent answer questions about your finances and, when you ask, tidy up your records. Bilance never moves money: there are no payments or transfers.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Bilance**.
3. Click **Install**, then sign in with your own Bilance account and approve access.

Or run `/add-plugin bilance` in chat.

In Grok Bot, open **Settings → Plugins**, install **Bilance**, and complete the same Bilance sign-in.

## MCP

```json
{
  "mcpServers": {
    "bilance": {
      "type": "http",
      "url": "https://mcp.bilanceapp.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Bilance uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Bilance sign-in when the plugin connects, and each user signs in with their own Bilance account. You sign in in the browser, and the agent never sees your Bilance password or bank login.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a Bilance account with an active subscription, trial, or complimentary access. You can turn off changes, turn off bank refreshes, or disconnect at any time in the Bilance app under **Settings → Connected AI apps**.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Overview | Accounts, balances, categories, tags, budgets, how fresh the data is, and how the numbers are defined |
| Transactions | Search and page through transactions, export CSV, and find likely merchant spellings; edit, recategorize, tag, split, add, convert, and delete transactions |
| Reports | Totals by period, category, merchant, or tag, monthly and period reports, and a year in review |
| Budgets and recurring payments | Budget progress, subscriptions and recurring bills with what is next and what is overdue; create, edit, and delete budgets, categories, tags, and recurring payments |
| Net worth and assets | What you own and owe, and the value history of an asset; create, edit, and delete assets |
| Accounts | Add manual accounts, and rename, hide, or adjust accounts |
| Bank sync | Refresh data from your bank, at most once a day |
| Household | Change the household filter saved in the app |

This list comes from Bilance's [plugin README](https://github.com/bilancetech/bilance-ai-plugins). The hosted server listed 49 tools when this plugin was added.

## Notes

- Changes run only when you ask and only while **Allow changes to your data** is on for the connection, which it is by default. Deleting transactions, budgets, categories, or assets removes them from Bilance.
- Accounts and transactions a partner shares with you are read-only, except that a shared transaction can be recategorized, excluded, starred, or marked seen, as in the app.
- Limits are 300 tool calls per user per day across all connected apps, 60 per minute, and one bank refresh per day.
- Disconnecting stops future access but does not erase what the agent has already received.

## Docs

- Connect AI apps to Bilance: https://bilanceapp.com/help/connect-ai-apps
- Bilance AI plugins: https://github.com/bilancetech/bilance-ai-plugins
- Bilance privacy policy: https://bilanceapp.com/privacy
- Server URL: https://mcp.bilanceapp.com/mcp

Logo is Bilance's official app icon, published in Bilance's `bilancetech/bilance-ai-plugins` repository on GitHub (`plugins/bilance/assets/bilance.png`), resized to 256×256.

## License

MIT
