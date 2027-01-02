# MarketCrew

Cursor plugin that connects agents to [MarketCrew](https://marketcrew.ai) through MarketCrew's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Live market data for about 1,000 US stocks, 250 funds, bitcoin and ether. Ask why a stock moved, where its support is, when it reports earnings, or which stocks are near a 52-week high. Answers come with numbers and links to the news. Read-only, no account needed.

## Install

Open Cursor Settings -> Plugins, search for **MarketCrew**, and click **Install**. Or run:

```
/add-plugin marketcrew
```

## MCP

```json
{
  "mcpServers": {
    "marketcrew": {
      "type": "http",
      "url": "https://marketcrew.ai/mcp"
    }
  }
}
```

MarketCrew is a public MCP server. No sign-in required.

## What agents can do

### Prices and technicals

| Tool | Description |
| --- | --- |
| `get_instrument_info` | Get an instrument's price, recent changes, session state, 52-week range, and market cap, sector, and next earnings date where they apply. |
| `get_price_history` | Get daily open, high, low, close, and volume history for a ticker. |
| `get_technical_indicators` | Calculate technical indicators for a ticker, such as moving averages, RSI, MACD, ATR, and ADX. |
| `get_key_levels` | Find support and resistance zones, round numbers, moving averages, and the 52-week high and low for a ticker. |
| `get_relative_strength` | Compare the strength of one ticker against another as a price ratio. |
| `get_event_stats` | See what historically followed the technical events active on a ticker today. |
| `get_ta_methodology` | Look up MarketCrew's notes on reading indicators, structure, levels, and regime. |

### Market context

| Tool | Description |
| --- | --- |
| `get_market_breadth` | Get the share of S&P 500 members above their 50-day and 200-day moving averages. |
| `get_intermarket` | Read the market environment through price ratios for asset rotation, risk appetite, defensive flows, and the dollar. |
| `get_sentiment_data` | Get the VIX level and changes, and Cboe's daily put/call ratios. |
| `get_macro_context` | Get sector P/E ratios and performance, US Treasury rates, and CPI inflation data. |
| `get_crypto_context` | Get BTC and ETH dominance, total market cap, Fear & Greed sentiment, funding rates, and open interest. |

### Screening and news

| Tool | Description |
| --- | --- |
| `find_stocks` | Screen US stocks, popular ETFs, and major crypto by theme, sector, market cap, price change, RSI, and other conditions. |
| `public_instrument_news` | Get the latest news for a ticker, with short summaries and source links. |
| `public_search_news` | Search news across tracked instruments, with short summaries and source links. |

### Monitoring

| Tool | Description |
| --- | --- |
| `get_monitoring_options` | See the options for price alerts, watchlist monitoring, and scheduled digests, with setup instructions. |

## Docs

- Website: https://marketcrew.ai
- MCP server: https://marketcrew.ai/mcp

Logo is the MarketCrew logo from the vendor's plugin submission.

## License

MIT
