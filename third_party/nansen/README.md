# Nansen

Cursor plugin that connects agents to [Nansen](https://www.nansen.ai) through Nansen's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Nansen brings onchain analytics into Grok Bot and Cursor. Ask about a token, a wallet, or what Smart Money is doing, and get answers from Nansen's labeled data across 30+ chains, including Ethereum, Solana, Base, Hyperliquid and Bitcoin: token info and holders, who bought or sold, Smart Money flows, a token screener, wallet portfolios, PnL and counterparties. Sign in with a Nansen account over OAuth. The 13 data tools are read-only and use Nansen API credits. Three zero-credit feedback tools let users report a bad answer to Nansen. Nothing trades, signs or moves funds.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Nansen**.
3. Click **Install**, then complete the Nansen sign-in prompt.

Or run `/add-plugin nansen` in chat.

## MCP

```json
{
  "mcpServers": {
    "nansen": {
      "type": "http",
      "url": "https://mcp.nansen.ai/ra/connector-curated/mcp"
    }
  }
}
```

Nansen supports OAuth 2.1 with PKCE and client ID metadata documents (CIMD) via `https://idp.nansen.ai`, so there is no client ID or API key to configure. Each person signs in with their own Nansen account.

## What agents can do

Once connected with a Nansen account, agents can query Nansen's labeled onchain data across 30+ chains (including Ethereum, Solana, Base, Hyperliquid and Bitcoin) through 13 read-only data tools and 3 zero-credit feedback tools:

- Token info, holders, and who bought or sold
- Smart Money flows and activity
- Token screener
- Wallet portfolios, PnL, and counterparties
- Reporting a bad answer back to Nansen

Nothing trades, signs transactions, or moves funds.

## Docs

- Website: https://www.nansen.ai
- Server URL: https://mcp.nansen.ai/ra/connector-curated/mcp

Logo is the Nansen logo from the vendor's plugin submission.

## License

MIT
