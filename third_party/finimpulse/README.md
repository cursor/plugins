# FinImpulse

Cursor plugin that connects agents to [FinImpulse](https://finimpulse.com) through FinImpulse's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Financial datasets and market data API: real-time US stock quotes and trades, historical prices, financial statements, analyst estimates, SEC filings, insider transactions, and institutional ownership. Connect your FinImpulse account to access read-only financial data tools.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **FinImpulse**.
3. Click **Install**, then complete the FinImpulse sign-in prompt.

Or run `/add-plugin finimpulse` in chat.

## MCP

```json
{
  "mcpServers": {
    "finimpulse": {
      "type": "http",
      "url": "https://mcp.finimpulse.com/mcp"
    }
  }
}
```

FinImpulse supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own FinImpulse account.

## What agents can do

| Category | Tools |
| --- | --- |
| Analysis | `get_analysis_analysts`, `get_analysis_earnings`, `get_analysis_recommendations`, `get_analysis_upgrades_downgrades` |
| Financials | `get_financials_balance_sheet`, `get_financials_cash_flow`, `get_financials_income_statement`, `get_financials_valuation_measures` |
| Price history | `get_histories`, `get_histories_currencies` |
| Holders | `get_holders_general`, `get_holders_insiders`, `get_holders_insiders_transactions`, `get_holders_institutional`, `get_holders_mutual_funds` |
| Fund holdings | `get_holdings_general`, `get_holdings_history`, `get_holdings_history_dates`, `get_holdings_top_holdings` |
| Markets and macro | `get_macro_economics`, `get_market_calendars`, `get_market_index`, `get_market_price`, `get_events_tickers` |
| Company data | `get_metrics`, `get_news`, `get_profile`, `get_summary`, `get_summary_lite` |
| Search | `get_search`, `get_search_lite` |
| SEC filings | `get_sec_filings_beneficial_ownership`, `get_sec_filings_cik`, `get_sec_filings_current_reports`, `get_sec_filings_events`, `get_sec_filings_insider_transactions`, `get_sec_filings_institutional_holdings`, `get_sec_filings_revenue_segments` |
| Statistics | `get_statistics_annual_returns`, `get_statistics_general`, `get_statistics_risks` |
| US stocks | `get_us_stocks_ohlcv`, `get_us_stocks_ohlcv_history`, `get_us_stocks_quotes`, `get_us_stocks_trades` |
| Reference | `get_api_docs` |

## Docs

- Website: https://finimpulse.com
- Server URL: https://mcp.finimpulse.com/mcp

Logo is the FinImpulse logo from the vendor's plugin submission.

## License

MIT
