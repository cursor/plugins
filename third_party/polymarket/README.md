# Polymarket

Cursor plugin that connects agents to [Polymarket](https://polymarket.com) through Polymarket's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Live Polymarket data in your agent: search markets and events, check current odds, order books, price history, trades, top holders, leaderboards and comments. Read-only, no account needed, and it never places trades.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Polymarket**.
3. Click **Install**.

Or run `/add-plugin polymarket` in chat.

## MCP

```json
{
  "mcpServers": {
    "polymarket": {
      "type": "http",
      "url": "https://mcp.polymarket.com/mcp"
    }
  }
}
```

No sign-in, client ID or API key is needed. All tools are read-only.

## What agents can do

| Tool | What it does |
| --- | --- |
| `search_markets` | Polymarket keyword search for events and their markets, with current odds (outcome probabilities) |
| `get_event` | Polymarket event by link, slug or eventId: its markets with probabilities, tokenIds, conditionIds and links |
| `list_markets` | Polymarket markets ranked by 24-hour or total volume, liquidity, soonest end or latest close, optionally within a tag |
| `list_events` | Polymarket events ranked by 24-hour or total volume, liquidity, soonest end or latest close, with their top markets |
| `get_market` | Polymarket market by link, slug or marketId: rules, probabilities, bid/ask, tokenIds and status |
| `get_order_book` | Polymarket live order book for one outcome token: bid and ask levels in shares, best bid/ask and spread |
| `get_prices` | Polymarket live quotes for up to 20 tokenIds (venue us: marketSlugs): probability, bid and ask, and spread |
| `get_price_history` | Polymarket price history for one outcome over a window: a downsampled series and its summary |
| `list_trades` | Polymarket trades in one market, newest first: time, outcome, side, price, shares, USD value and trader |
| `get_market_holders` | Polymarket's largest holders of each outcome in one market, by net shares, plus open interest in USD |
| `get_trader_leaderboard` | Polymarket trader leaderboard: traders ranked by profit in USD or volume in shares, over 1d, 1w, 1m or all time |
| `list_biggest_winners` | Polymarket's biggest winning positions resolved in a window, ranked by profit in USD, one row per position |
| `get_builder_leaderboard` | Polymarket builder leaderboard: apps and bots that route orders, ranked by the volume they brought in |
| `list_comments` | Polymarket discussion comments for one event, with replies and likes |
| `get_market_clarifications` | Polymarket's official clarifications to a market's or event's resolution rules, newest first |

## Docs

- Website: https://polymarket.com
- Server URL: https://mcp.polymarket.com/mcp

Logo is the Polymarket logo from the vendor's plugin submission.

## License

MIT
