# Spiking

Cursor plugin that connects agents to [Spiking](https://spiking.com) through Spiking's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Spiking gives Grok read-only access to US stock filing data: institutional fund moves from SEC 13F filings, open-market insider trades from Form 4, the Holy Grail portfolio aggregated from top funds, a single ticker's smart-money picture, and Spiking's ticker alerts. Ask "Which funds added NVDA last quarter?" or "Show insider buys over $1M this month". The tools only read data and cannot trade or change accounts. Sign-in is OAuth with a Spiking login. Market information only, not investment advice.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Spiking**.
3. Click **Install**, then complete the Spiking sign-in prompt.

Or run `/add-plugin spiking` in chat.

## MCP

```json
{
  "mcpServers": {
    "spiking": {
      "type": "http",
      "url": "https://mcp.spiking.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Spiking sign-in at `mcp.spiking.com`. Spiking supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Spiking account.

## What agents can do

| Category | Tools |
| --- | --- |
| Funds (13F) | `list_fund_moves`, `get_fund_model_portfolio` |
| Insider trades (Form 4) | `list_insider_trades` |
| Tickers | `get_ticker_smart_money`, `get_ticker_alerts` |

## Docs

- Website: https://spiking.com
- Server URL: https://mcp.spiking.com/mcp

Logo is the Spiking logo from the vendor's plugin submission.

## License

MIT
