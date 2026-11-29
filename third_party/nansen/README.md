# Nansen

Cursor plugin that connects agents to [Nansen](https://nansen.ai), the onchain analytics platform, through Nansen's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Look up tokens, holders, prices, and quant scores; screen tokens; compare Smart Money, whale, and exchange flows; find who bought or sold a token; and read wallet portfolios, PnL, counterparties, and related addresses across 30+ chains including Ethereum, Solana, Base, Hyperliquid, and Bitcoin. Every tool is read-only, and data calls spend the Nansen API credits of the account you sign in with.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Nansen**.
3. Click **Install**, then complete the Nansen sign-in prompt and click **Allow** to grant `nansen:read`.

Or run `/add-plugin nansen` in chat.

In Grok Bot, open **Settings → Plugins**, install **Nansen**, and complete the same Nansen sign-in.

## MCP

```json
{
  "mcpServers": {
    "nansen": {
      "type": "http",
      "url": "https://mcp.nansen.ai/ra/connector-curated/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (S256) through Nansen sign-in at `idp.nansen.ai`, with the single scope `nansen:read`. Nansen identifies clients with Client ID Metadata Documents instead of dynamic client registration, so there is no API key, client ID, or secret to configure. Each user signs in with their own Nansen account, and tool calls are billed to that account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. Nansen accepts Cursor's hosted `https://www.cursor.com/agents/mcp/oauth/callback` redirect and rejects custom-scheme (`cursor://`) and loopback callbacks. Nansen documents account sign-in as working only from its listed connector clients (Grok Bot among them); if sign-in fails from another client, Nansen's documented alternative is its API-key server at `https://mcp.nansen.ai/ra/mcp` with a `NANSEN-API-KEY` header, which this plugin does not configure.

## Before you connect

You need a Nansen account. Data-tool calls spend that account's [Nansen API credits](https://docs.nansen.ai/getting-started/credits), not a Cursor subscription, and are subject to the account's [rate limits](https://docs.nansen.ai/getting-started/rate-limits). One prompt can trigger several tool calls, and some calls cost more than others (see the table below). Some tools also need a Nansen Pro plan. Check your balance and per-call usage at [app.nansen.ai/api](https://app.nansen.ai/api?tab=usage-analytics).

Everything here is read-only. The server cannot trade, sign transactions, move assets, or change your Nansen account; the only write is `submit_feedback`, which files a product-feedback report with Nansen.

## What agents can do

| Area | Tool | Credits per call |
| --- | --- | --- |
| Search | `general_search` (token, entity, wallet, or `.eth`/`.sol` name) | 0 |
| Token info | `token_info`, `token_ohlcv`, `token_recent_flows_summary`, `token_who_bought_sold` | 1 each |
| Token discovery | `token_discovery_screener` | 1 (2 when screening spot and Hyperliquid together) |
| Token holders | `token_current_top_holders` | 20 on-chain (Pro plan); 5 for Hyperliquid perps |
| Token scores | `token_quant_scores` | 5 |
| Smart Money | `smart_traders_and_funds_token_balances` | 5 |
| Wallets | `address_portfolio`, `wallet_pnl_summary`, `address_related_addresses` | 1 (per chain or mode; up to 2) |
| Wallet counterparties | `address_counterparties` | 5 |
| Product feedback | `get_feedback_preferences`, `submit_feedback`, `get_feedback` | 0 |

Nansen documents 13 data tools and 3 feedback tools on this curated endpoint at the time of writing. The hosted server is the source of truth for tool names, schemas, and prices; see [Connectors](https://docs.nansen.ai/mcp/connectors) for the current list. Call `general_search` for `ETH` as a free smoke test after connecting.

## Notes

- Start with `general_search` to resolve a symbol, entity name, or `.eth`/`.sol` domain to the contract or address the other tools take.
- Each successful underlying API request is charged, so a tool call that fails partway can still spend credits.
- `token_current_top_holders` on-chain queries require a Nansen Pro plan and are the most expensive call on this server.
- The feedback tools are governed by a saved per-account preference. The agent should read `get_feedback_preferences` and ask before calling `submit_feedback`; reports are limited to seven per account per week.
- Before republishing data returned by these tools, read Nansen's [redistribution guidelines](https://docs.nansen.ai/mcp/redistribution-guidelines).
- Failed calls return a safe error with a request ID; send that ID to Nansen support, never a token or API key.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Nansen MCP overview: https://docs.nansen.ai/mcp/overview
- Connectors (curated tools, credits per call): https://docs.nansen.ai/mcp/connectors
- Full tool catalog (API-key server): https://docs.nansen.ai/mcp/connecting/tools
- API credits: https://docs.nansen.ai/getting-started/credits
- Server URL: https://mcp.nansen.ai/ra/connector-curated/mcp

Logo is Nansen's official orbit mark, the apple-touch-icon published on nansen.ai, resized from 180×180 to 256×256.

## License

MIT
