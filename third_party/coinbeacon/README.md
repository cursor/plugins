# CoinBeacon

Cursor plugin that connects agents to [CoinBeacon](https://coinbeacon.io) through CoinBeacon's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Live Bitcoin and crypto market data in your chat: prices, top gainers and losers, funding rates, open interest, liquidations, trends and screener results for Bitcoin (BTC), Ethereum (ETH), Solana (SOL) and other coins across major exchanges. For crypto trading and research. Sign in to see your own CoinBeacon alerts and watchlists, and to set, pause or resume a price alert. It places no trades, holds no funds and gives no advice.

## Install

Open Cursor Settings -> Plugins, search for **CoinBeacon**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin coinbeacon`.

## MCP

```json
{
  "mcpServers": {
    "coinbeacon": {
      "type": "http",
      "url": "https://api.coinbeacon.io/mcp"
    }
  }
}
```

CoinBeacon uses OAuth 2.0 with PKCE and client ID metadata documents (CIMD), so there is no API key to configure. Each person signs in with their own CoinBeacon account.

## What agents can do

### Market Data & Screeners

| Tool | What it does |
| --- | --- |
| `top_movers` | Biggest gainers and losers over a window (5m-24h) on one exchange. |
| `volume_movers` | Coins trading far above normal volume (1-60m window). |
| `pumps_and_dumps` | Coins that just moved abnormally fast or hit fresh 24h highs/lows. |
| `market_overview` | Whole-market snapshot: total market cap, BTC/ETH dominance, Fear & Greed, average funding, trend scores, and RSI. |
| `coin_overview` | Price, percentage changes, market cap, rank, supply, volume, and contract for up to 10 coins. |
| `coin_trend` | Trend score (-100 to +100) and RSI across timeframes for one coin. |
| `trend_scanner` | Coins with aligned trend scores. |
| `screener_preset` | Runs a named Screener preset (oversold, volume-surge, near-ath, funding-negative, and more). |

### Derivatives & Positioning

| Tool | What it does |
| --- | --- |
| `funding_rates` | Perpetual funding rates, per coin across exchanges or market extremes. |
| `liquidations` | Futures liquidations (totals, top coins, cascades) over 5m/1h/24h. |
| `open_interest` | Open interest totals and biggest rises/falls. |
| `long_short_ratio` | Long/short positioning for one coin. |

### Alerts, Watchlists & Usage

| Tool | What it does |
| --- | --- |
| `list_my_alerts` | List your alerts, active then paused. |
| `list_my_watchlists` | List your watchlists and the coins on them. |
| `set_price_alert` | Set a price alert. |
| `pause_alert` | Pause an alert. |
| `resume_alert` | Resume a paused alert. |
| `connector_usage` | Today's API credit usage, daily limit, reset time, and rate limit. |

## Docs

- Website: https://coinbeacon.io
- MCP server: `https://api.coinbeacon.io/mcp`

Logo is the CoinBeacon logo from the vendor's plugin submission.

## License

MIT
