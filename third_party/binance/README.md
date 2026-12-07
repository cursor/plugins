# Binance

Cursor plugin that connects agents to [Binance](https://www.binance.com), the cryptocurrency exchange, through Binance's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server for public market data.

Read live Binance market data without signing in: USDⓈ-M futures prices, price tickers, order books, candlesticks, and funding rates.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Binance**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin binance` in chat.

In Grok Bot, open **Settings → Plugins** and install **Binance**.

## MCP

```json
{
  "mcpServers": {
    "binance": {
      "type": "http",
      "url": "https://mcp.binance.com/mcp_server/mcp",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. The server answers without sign-in; when this plugin was added, a read-only `get_futures_usds_symbol_price_ticker` call worked with no credentials. If Binance adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Futures prices | Read the latest price for a USDⓈ-M futures symbol (`get_futures_usds_symbol_price_ticker`) |
| Tickers | Read live price tickers for Binance markets |
| Order books | Read current bids and asks for a market |
| Candlesticks | Read candlestick (kline) price history for a market |
| Funding | Read funding rates for perpetual futures |

Binance documents its public market data as tickers, order books, candles, and funding. The hosted server is the source of truth for tool names and schemas; see [Binance's MCP Server docs](https://developers.binance.com/en/docs/agent-native/mcp-server) for the current list. Ask for the current BTCUSDT futures price as a read-only smoke test after connecting.

## Notes

- This plugin reads public market data only. It cannot see balances, place orders, or move funds. Binance runs those tools on a separate MCP server at `https://agent.binance.com/mcp/agentic`, which needs Binance OAuth sign-in and works inside a dedicated Agentic sub-account; this plugin does not connect to it.
- Prices move fast. Check the timestamp on each result.
- The agent reports data. Nothing here is investment advice.
- Revoke access by disconnecting the plugin.

## Docs

- Binance MCP Server: https://developers.binance.com/en/docs/agent-native/mcp-server
- Binance: https://www.binance.com
- Server URL: https://mcp.binance.com/mcp_server/mcp

Logo is Binance's official mark, from the verified `binance` GitHub organization, resized to 256×256.

## License

MIT
