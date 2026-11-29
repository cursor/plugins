# Phillip Securities

Cursor plugin that connects agents to a [POEMS](https://www.poems.com.sg) account at Phillip Securities through the official remote [Model Context Protocol](https://modelcontextprotocol.io/) server at `ai.poems.com.sg`.

Lay out your holdings across exchanges and unit trusts with quantities, market values, and realized gains or losses; check your available balance, buying power by financing grade, margin, and any margin calls; and pull realized profit and loss by period, grouped by currency.

This is a read-only view of the signed-in POEMS account. The server does not place, amend, or cancel orders, move funds, or change account settings.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Phillip Securities**.
3. Click **Install**, then complete the POEMS sign-in prompt.

Or run `/add-plugin phillip-securities` in chat.

In Grok Bot, open **Settings → Plugins**, install **Phillip Securities**, and complete the same POEMS sign-in.

## MCP

```json
{
  "mcpServers": {
    "phillip-securities": {
      "type": "http",
      "url": "https://ai.poems.com.sg/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against Phillip Securities' own authorization server at `ai.poems.com.sg` (sign-in at `ai.poems.com.sg/sso/login`, the POEMS single sign-on). Cursor registers itself and prompts for POEMS sign-in when the plugin connects, so there is no API key or client ID to configure. The server requests a single scope, `portfolio`, and each user signs in with their own POEMS credentials; the connection sees only that account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. The registration endpoint accepts localhost and https Cursor callbacks and rejects custom-scheme URIs.

## Before you connect

You need a POEMS account with Phillip Securities Singapore. The agent sees the same holdings, balances, and realized P&L that you see in POEMS, so treat the connection like access to your account statements. Information returned is for reference only and is not investment advice.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Account | Available balance, buying power by financing grade, margin position, and outstanding margin calls |
| Holdings | Positions across exchanges and unit trusts, with quantities, market values, and realized gains or losses |
| Realized P&L | Realized profit and loss for a chosen period, grouped by currency, and the list of periods available |

Phillip Securities' connector listing names four tools: `get_account_details`, `get_holdings`, `get_realized_pl`, and `get_realized_pl_periods`. All four read data; the server's authorization metadata advertises only the `portfolio` scope and no trading or transfer scope. The hosted server requires sign-in before it answers `tools/list`, so it is the source of truth for tool names and schemas.

## Notes

- Everything is read-only. If you want to trade, do it in POEMS; the agent cannot place or cancel orders through this connection.
- Realized P&L is reported per currency, so totals across SGD, USD, HKD, and other currencies are not combined for you. Ask the agent to convert at a stated rate if you want a single figure.
- Revoke access by disconnecting the plugin in Cursor or Grok Bot.

## Docs

- POEMS: https://www.poems.com.sg
- Server URL: https://ai.poems.com.sg/mcp

Logo is the POEMS SG app icon published by Phillip Securities.

## License

MIT
