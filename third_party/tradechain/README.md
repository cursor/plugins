# TradeChain

Cursor plugin that connects agents to [TradeChain](https://www.trade-chain.xyz) through TradeChain's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

TradeChain is a UK platform where tradesperson reviews can only come from customers who paid for the job. This public MCP server lets AI assistants search for UK tradespeople on TradeChain and check UK companies on the Companies House register.

It works as a tradesperson due diligence tool and directory: find tradespeople by trade and location, then check a business's proprietary trust score, reviews and Companies House status before you hire.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **TradeChain**.
3. Click **Install**.

Or run `/add-plugin tradechain` in chat.

## MCP

```json
{
  "mcpServers": {
    "tradechain": {
      "type": "http",
      "url": "https://www.trade-chain.xyz/api/mcp/public"
    }
  }
}
```

TradeChain is a public read-only MCP server with no sign-in or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_directory_tradespeople` | Search TradeChain for UK tradespeople by trade category and location (both required). |
| `lookup_company` | Due diligence check on a UK company before hiring a tradesperson. Searches the official Companies House register by company name or number and/or registered office address... |
| `list_trade_categories` | List the valid trade category values for TradeChain searches: the category labels accepted by search_directory_tradespeople and the distinct categories currently in use... |

## Docs

- Website: https://www.trade-chain.xyz
- Server URL: https://www.trade-chain.xyz/api/mcp/public

Logo is the TradeChain logo from the vendor's plugin submission.

## License

MIT
