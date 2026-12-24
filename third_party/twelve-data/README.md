# Twelve Data

Cursor plugin that connects agents to [Twelve Data](https://twelvedata.com) through Twelve Data's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect to Twelve Data's global financial market data API for real-time and historical prices across stocks, ETFs, forex, crypto, mutual funds, and indices. Includes 60+ technical indicators, company fundamentals, earnings, dividends, analyst ratings and price targets, currency conversion, market movers, and symbol search.

## Install

Open Cursor Settings -> Plugins, search for **Twelve Data**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin twelve-data`.

## MCP

```json
{
  "mcpServers": {
    "twelve-data": {
      "type": "http",
      "url": "https://mcp.twelvedata.com/mcp"
    }
  }
}
```

Twelve Data supports OAuth 2.1 with dynamic client registration (DCR), Client ID Metadata Document (CIMD), and PKCE, so there is no client ID or API key to configure. Each person signs in with their own Twelve Data account.

## What agents can do

The server exposes 25 tools:

| Category | Tools |
| --- | --- |
| Prices, quotes, and time series | `get_price`, `get_quote`, `get_time_series`, `get_earliest_timestamp`, `currency_conversion`, `get_technical_indicator`, `get_market_movers`, `get_market_state` |
| Fundamentals and corporate actions | `get_company_info`, `get_company_news`, `get_financials`, `get_earnings`, `get_dividends`, `get_splits`, `get_statistics`, `get_market_cap`, `get_analyst_data`, `get_ipo_calendar`, `get_regulatory_data` |
| Funds, discovery, and account | `get_etf_data`, `get_mutual_fund_data`, `search_symbol`, `get_reference_data`, `auth_status`, `get_api_usage` |

## Docs

- Website: https://twelvedata.com
- MCP server URL: `https://mcp.twelvedata.com/mcp`

Logo is the Twelve Data logo from the vendor's plugin submission.

## License

MIT
