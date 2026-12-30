# Stocktwits

Cursor plugin that connects agents to [Stocktwits](https://stocktwits.com) through Stocktwits's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find out what's trending on Stocktwits, get sentiment, message volume and community messages.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Stocktwits**.
3. Click **Install**, then complete the Stocktwits sign-in prompt.

Or run `/add-plugin stocktwits` in chat.

## MCP

```json
{
  "mcpServers": {
    "stocktwits": {
      "type": "http",
      "url": "https://mcp.stocktwits.com/mcp"
    }
  }
}
```

Stocktwits supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Category | Tools |
| --- | --- |
| Trending & Symbols | `get_trending_symbols`, `get_symbol`, `get_symbol_pulse`, `get_widget_registry` |
| Sentiment & Volume | `get_sentiment`, `get_sentiment_history`, `get_message_volume`, `get_message_volume_history` |
| Streams & Watchlists | `get_symbol_messages`, `get_user_messages`, `get_following_feed`, `get_watchlist_feed`, `whoami` |

## Docs

- Website: https://stocktwits.com
- Server URL: https://mcp.stocktwits.com/mcp

Logo is the Stocktwits logo from the vendor's plugin submission.

## License

MIT
