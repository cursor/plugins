# Clarifo

Cursor plugin that connects agents to [Clarifo](https://www.clarifo.com) through Clarifo's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Cited financial research on 7,000+ US and Nordic public companies. Clarifo turns SEC filings, annual reports and interim reports into answers, tables and peer comparisons, with every figure linked back to its source filing page.

## Install

In Cursor, open **Settings -> Plugins**, search for **Clarifo**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin clarifo`.

## MCP

```json
{
  "mcpServers": {
    "clarifo": {
      "type": "http",
      "url": "https://mcp.clarifo.com/mcp"
    }
  }
}
```

Clarifo supports OAuth 2.1 with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `activate_automation` | activate automation |
| `answer_reporting_standards` | answer reporting standards |
| `apply_document_update` | apply document update |
| `automations` | automations |
| `company_events` | company events |
| `compare_companies` | compare companies |
| `create_automation_draft` | create automation draft |
| `dd_quickscan` | dd quickscan |
| `detect_inflection_points` | detect inflection points |
| `discover_companies` | discover companies |
| `document_summary` | document summary |
| `fetch_edgar_filing_on_demand` | fetch edgar filing on demand |
| `forecast_financials` | forecast financials |
| `generate_visual_cards` | generate visual cards |
| `get_ceo_barometer` | get ceo barometer |
| `get_company_financials` | get company financials |
| `get_company_profile` | get company profile |
| `get_company_snapshot` | get company snapshot |
| `get_filing_snapshot` | get filing snapshot |
| `get_financial_statement` | get financial statement |
| `get_industry_valuation_benchmark` | get industry valuation benchmark |
| `get_revenue_geography` | get revenue geography |
| `get_sector_peer_set` | get sector peer set |
| `get_segment_financials` | get segment financials |
| `get_stock_price` | get stock price |
| `get_valuation_history` | get valuation history |
| `get_visual_cards_guide` | get visual cards guide |
| `get_workspace_item` | get workspace item |
| `governance` | governance |
| `insider_activity` | insider activity |
| `intelligence` | intelligence |
| `list_workspace_items` | list workspace items |
| `move_to_trash` | move to trash |
| `notes` | notes |
| `open_in_clarifo` | open in clarifo |
| `ownership` | ownership |
| `portfolios` | portfolios |
| `preview_document_update` | preview document update |
| `render_chart` | render chart |
| `reporting_change` | reporting change |
| `research_company` | research company |
| `resolve_entities` | resolve entities |
| `restore_from_trash` | restore from trash |
| `save_note` | save note |
| `save_to_workspace` | save to workspace |
| `score_ceo_sentiment_for_company` | score ceo sentiment for company |
| `screen_companies` | screen companies |
| `screen_companies_multi` | screen companies multi |
| `screen_metric_trend` | screen metric trend |
| `screen_quality_growers` | screen quality growers |
| `screen_segments` | screen segments |
| `search_filing_content` | search filing content |
| `search_filings` | search filings |
| `update_automation` | update automation |
| `value_company` | value company |

## Docs

- Website: https://www.clarifo.com
- MCP Server: https://mcp.clarifo.com/mcp

Logo is the Clarifo logo from the vendor's plugin submission.

## License

MIT
