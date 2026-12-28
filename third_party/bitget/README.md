# Bitget

Cursor plugin that connects agents to [Bitget](https://www.bitget.com/activity-hub/agent-hub) through Bitget's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Bitget is a cryptocurrency exchange and market data provider. The Bitget MCP server gives an agent real-time crypto and US stock market data: spot and futures prices, candlestick charts, order books and recent trades, funding rates and open interest, exchange proof of reserves, institutional ETF flows, whale and fund flow signals, token unlocks, technical indicators, US stock quotes, financials, analyst estimates and ownership, ETF performance, market sentiment, and financial news. All tools are read-only.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Bitget**.
3. Click **Install**.

Or run `/add-plugin bitget` in chat.

## MCP

```json
{
  "mcpServers": {
    "bitget": {
      "type": "http",
      "url": "https://agent.bitget.com/mcp/cursor"
    }
  }
}
```

Bitget's hosted MCP server provides public read-only market data without requiring sign-in, and also supports OAuth with dynamic client registration.

## What agents can do

| Category | Tools |
| --- | --- |
| Crypto market data | `get_crypto_tickers`, `get_crypto_candles`, `get_crypto_orderbook_and_trades`, `get_crypto_derivatives_metrics`, `get_crypto_technical_indicators` |
| Crypto flows and on-chain | `get_crypto_etf_and_institutional_flows`, `get_crypto_whale_and_flow_signals`, `get_token_info_and_unlocks`, `get_exchange_transparency` |
| US stocks and ETFs | `get_us_stock_quote_and_profile`, `get_us_stock_financials`, `get_us_stock_analyst_estimates`, `get_us_stock_ownership`, `get_etf_overview_and_performance` |
| Sentiment and news | `get_market_sentiment`, `search_financial_news` |

## Docs

- Website: https://www.bitget.com/activity-hub/agent-hub
- Server URL: https://agent.bitget.com/mcp/cursor

Logo is the Bitget logo from the vendor's plugin submission.

## License

MIT
