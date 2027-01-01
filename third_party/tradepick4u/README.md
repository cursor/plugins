# TradePick4U

Cursor plugin that connects agents to [TradePick4U](https://www.tradepick4u.com) through TradePick4U's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Look up when a US company reports earnings next, how far its stock usually moves, and whether the stock market or Bitcoin looks fearful or greedy. Read only, no sign-in, no prices and no trading. For information only.

## Install

In Cursor, open **Settings -> Plugins**, search for **TradePick4U**, and click **Install**. No sign-in is required.

Or run `/add-plugin tradepick4u` in agent chat.

## MCP

```json
{
  "mcpServers": {
    "tradepick4u": {
      "type": "http",
      "url": "https://www.tradepick4u.com/mcp"
    }
  }
}
```

TradePick4U requires no sign-in, client ID, or API key. All tools are public and read-only.

## What agents can do

| Tool | Description |
| --- | --- |
| `get_market_mood` | Use this when the user asks whether the US stock market or Bitcoin is fearful or greedy, or wants a fear and greed reading. Returns TradePick4U's own daily 0 to 100 score. It is not CNN's index and not a forecast. |
| `get_earnings` | Use this when the user asks when a US company reports earnings next, or how far its stock usually moves after earnings. Covers the 1,500 biggest US-listed companies. Says whether the date is announced or only expected. |
| `list_upcoming_earnings` | Use this when the user asks which big US companies report earnings soon. Returns up to 25 reports in date order. |
| `get_usual_daily_move` | Use this when the user asks how much a US stock normally moves in a day, or whether a move is big for that stock. Measured over the last 20 trading days. It does not return prices. |

## Docs

- Website: https://www.tradepick4u.com
- MCP server URL: `https://www.tradepick4u.com/mcp`

Logo is the TradePick4U logo from the vendor's plugin submission.

## License

MIT
