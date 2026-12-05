# Binance

Cursor plugin that connects agents to [Binance](https://www.binance.com) through Binance's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Binance is a cryptocurrency exchange. Read live Binance market data, such as futures price tickers.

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

The plugin ships the server URL only, with no API key or client ID. When this plugin was added, the server answered a read-only `get_futures_usds_symbol_price_ticker` call without any sign-in. If Binance adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Market data | Read live prices, such as the USDⓈ-M futures symbol price ticker (`get_futures_usds_symbol_price_ticker`) |

Binance publishes no public documentation for this server that could be found, and only the tool named above was checked. The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Binance tools after connecting to see everything it offers.

## Notes

- Only read-only market data was checked when this plugin was added.
- Prices move fast. Check the timestamp on each result.
- The agent reports data. Nothing here is investment advice.
- Revoke access by disconnecting the plugin.

## Docs

- Binance: https://www.binance.com
- Server URL: https://mcp.binance.com/mcp_server/mcp

Logo is Binance's official mark, from the verified `binance` GitHub organization, resized to 256×256.

## License

MIT
