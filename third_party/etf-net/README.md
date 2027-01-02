# ETF.net

Cursor plugin that connects agents to [ETF.net](https://etf.net) through ETF.net's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find the best ETFs: dividend, Index Funds, gold, bond, tech, semiconductor, energy and AI. Look up any ETF we cover, compare several, and see yields, fees, returns and holdings. No login.

## Install

Open Cursor Settings -> Plugins, search for **ETF.net**, and click **Install**. Or run:

```
/add-plugin etf-net
```

## MCP

```json
{
  "mcpServers": {
    "etf-net": {
      "type": "http",
      "url": "https://mcp.etf.net/mcp"
    }
  }
}
```

ETF.net is a public MCP server. No sign-in required.

## What agents can do

### Find and compare

| Tool | Description |
| --- | --- |
| `find_etfs` | Find the highest-rated US-listed ETFs on a topic, each with its ETF.net Grade and a link. |
| `compare_etfs` | Look up one US-listed ETF by ticker, or compare up to ten, with each fund's Grade and category rank. |
| `list_etfs` | Get a ready-made list of US-listed ETFs, such as highest dividend yield, lowest expense ratio, or most popular. |

### News and holdings

| Tool | Description |
| --- | --- |
| `get_etf_news` | Find ETF.net news on US-listed ETFs, such as why a fund moved. |
| `get_etf_holdings` | Find the ETF.net pages for a fund's holdings, sectors, and countries, how two funds overlap, or which ETFs hold a stock. |

## Docs

- Website: https://etf.net
- MCP server: https://mcp.etf.net/mcp

Logo is the ETF.net logo from the vendor's plugin submission.

## License

MIT
