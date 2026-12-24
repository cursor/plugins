# BadOnion

Cursor plugin that connects agents to [BadOnion](https://badonion.co.kr) through BadOnion's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

BadOnion Data gives investors read-only access to Korean real-economy data. Ask for monthly exports and imports by HS code for 26 economies, trade series linked to listed companies, company financials, producer prices, GPU rental and memory prices, and monthly sales of Japanese and Taiwanese companies. It returns figures and charts with year-over-year changes, so people can check demand before earnings. 41 tools, all read-only. OAuth sign-in with a BadOnion account; paid plans get the data in their plan.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **BadOnion**.
3. Click **Install**, then complete the BadOnion sign-in prompt.

Or run `/add-plugin badonion` in chat.

## MCP

```json
{
  "mcpServers": {
    "badonion": {
      "type": "http",
      "url": "https://badonion.co.kr/mcp"
    }
  }
}
```

BadOnion supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own BadOnion account.

## What agents can do

### Trade & Producer Prices

| Tool | Description |
| --- | --- |
| `tr_codes` | Look up trade series codes |
| `tr_series` | Get a trade data series |
| `tr_chart` | Chart a trade data series |
| `tr_surge` | Find trade series with surging values |
| `pt_items` | List items in the `pt` dataset |
| `pt_item` | Get data for one item in the `pt` dataset |
| `pt_origins` | Get the origin breakdown in the `pt` dataset |
| `ppi_series` | List producer price index series |
| `ppi_observations` | Get observations for a producer price index series |

### Company Financials

| Tool | Description |
| --- | --- |
| `fin_stocks` | Look up stocks covered by the financials data |
| `fin_overview` | Get a company's financial overview |
| `fin_summary` | Get a company's financial summary |
| `fin_income` | Get a company's income statement data |
| `fin_segments` | Get a company's segment data |
| `fin_estimates` | Get a company's financial estimates |

### Japan & Taiwan Monthly Sales

| Tool | Description |
| --- | --- |
| `jm_companies` | List Japanese companies with monthly sales data |
| `jm_company` | Get monthly sales data for one Japanese company |
| `jm_latest` | Get the latest Japanese monthly sales data |
| `jm_series` | Get a Japanese monthly sales series |
| `tw_revenue` | Get monthly revenue for Taiwanese companies |

### GPU, Memory & Component Prices

| Tool | Description |
| --- | --- |
| `sp_catalog` | Browse the price data catalog |
| `sp_prices` | Get price data for a catalog item |
| `sp_price_index` | Get price index data |
| `sp_inventory` | Get inventory data |
| `sp_leadtime` | Get lead time data |

### AI, Markets & Flows

| Tool | Description |
| --- | --- |
| `ai_companies` | List companies in the AI dataset |
| `ai_company` | Get AI dataset details for one company |
| `ar_market` | Get market data from the `ar` dataset |
| `ar_usage` | Get usage data from the `ar` dataset |
| `ic_spend` | Get spending data from the `ic` dataset |
| `mp_flows` | List flow data in the `mp` dataset |
| `mp_flow_series` | Get a flow series from the `mp` dataset |
| `mp_flow_chart` | Chart a flow series from the `mp` dataset |
| `mp_screen` | Screen the `mp` dataset |
| `ms_markets` | List markets in the `ms` dataset |
| `ms_items` | List items in the `ms` dataset |
| `ms_item` | Get data for one item in the `ms` dataset |
| `ms_breakdown` | Get a breakdown from the `ms` dataset |

### Posts & Usage

| Tool | Description |
| --- | --- |
| `bd_posts` | List BadOnion posts |
| `bd_post` | Read a BadOnion post |
| `get_mcp_usage` | Check MCP usage for the account |

## Docs

- Website: https://badonion.co.kr
- Server URL: https://badonion.co.kr/mcp

Logo is the BadOnion logo from the vendor's plugin submission.

## License

MIT
