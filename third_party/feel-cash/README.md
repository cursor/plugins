# Feel.cash

Cursor plugin that connects agents to [Feel.cash](https://feel.cash/agents) through Feel.cash's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Feel.cash helps you research US companies and compare indicative prices for tokenized stocks across issuers and chains. Explore financial results, news and issuer terms. Public, read-only data. No sign-in, wallet access or trading.

## Install

Open Cursor Settings -> Plugins, search for **Feel.cash**, and click **Install**. Or run:

```
/add-plugin feel-cash
```

## MCP

```json
{
  "mcpServers": {
    "feel-cash": {
      "type": "http",
      "url": "https://api.feel.cash/mcp"
    }
  }
}
```

Feel.cash is a public MCP server. No sign-in required.

## What agents can do

### Tokenized stocks

| Tool | Description |
| --- | --- |
| `search_tokenized_stocks` | Find tokenized US stocks and funds by ticker, company name, token symbol, or address. |
| `get_tokenized_stock` | View one company's share price and tokens by issuer and chain, with premium, liquidity, volume, and holders. |
| `compare_tokenized_stock_quotes` | Find the lowest buy or highest sell quote for an amount and chain, before network and Feel fees. |

### Research

| Tool | Description |
| --- | --- |
| `get_stock_research` | Get the profile, share quote, fundamentals, earnings, analyst consensus, and recent news for the company behind a tokenized stock. |
| `list_tokenized_stock_issuers` | Compare issuers of tokenized stocks by legal entity, backing, redemption, dividends, fees, and excluded countries, with sources. |

## Docs

- Website: https://feel.cash/agents
- MCP server: https://api.feel.cash/mcp

Logo is the Feel.cash logo from the vendor's plugin submission.

## License

MIT
