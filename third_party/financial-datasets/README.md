# Financial Datasets

Cursor plugin that connects agents to [Financial Datasets](https://www.financialdatasets.ai/) through Financial Datasets's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Financial Datasets gives your AI agent access to structured, real-time stock market data for 27,000+ active and delisted U.S. tickers. Research companies and markets with real-time and historical prices, primary-source SEC filings, financial statements and metrics, earnings, operating KPIs, news, insider and institutional ownership, index fund holdings, interest rates, and stock screening.

## Install

Open Cursor Settings -> Plugins, search for **Financial Datasets**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin financial-datasets
```

## MCP

```json
{
  "mcpServers": {
    "financial-datasets": {
      "type": "http",
      "url": "https://mcp.financialdatasets.ai"
    }
  }
}
```

Financial Datasets requires OAuth sign-in with a Financial Datasets account.

## What agents can do

| Tool | Description |
| --- | --- |
| `get_balance` | Check your plan, remaining balance, and auto-refill setting. |
| `get_company_facts` | Look up a company's sector, industry, exchange, location, and SEC identifiers. |
| `get_earnings` | Get a company's latest earnings or a feed of newly filed earnings. |
| `submit_feedback` | Send feedback about data or tools to the Financial Datasets team. |
| `get_filings` | List a company's SEC filings or read sections of a 10-K, 10-Q, or 8-K. |
| `get_financials` | Get income statements, balance sheets, cash flows, segments, debt, and other reported financials. |
| `get_index_fund` | Get the holdings and weights of an ETF or index fund. |
| `get_insider_trades` | See insider trades, planned sales, trading plans, and ownership. |
| `get_institutional_ownership` | See institutional holdings and owners of more than 5% of a company's shares. |
| `get_macro_data` | Get macroeconomic data such as Treasury yields, central bank rates, and inflation. |
| `get_metrics` | Get valuation ratios, margins, company KPIs, and management guidance. |
| `get_news` | Get recent news for a company or the broader market. |
| `get_offerings` | Research IPO filings, IPO valuations, and private placements. |
| `get_politician_trades` | See stock trades disclosed by members of the US House of Representatives. |
| `search` | Search company filings for relevant passages, with links to the source. |
| `get_stock_prices` | Get the latest or historical prices for a stock. |
| `screen_stocks` | Find stocks that match financial metrics, valuation ratios, and company attributes. |

## Docs

- Website: https://www.financialdatasets.ai/
- MCP server: https://mcp.financialdatasets.ai

Logo is the Financial Datasets logo provided by Financial Datasets.

## License

MIT
