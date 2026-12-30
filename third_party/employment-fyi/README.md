# employment.fyi

Cursor plugin that connects agents to [employment.fyi](https://employment.fyi) through employment.fyi's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Free US work rules for layoffs, visas, background checks, job ads and contracts, each with its official source and checked date, as information, not legal advice.

## Install

Open Cursor Settings -> Plugins, search for **employment.fyi**, and click **Install**. Or run:

```
/add-plugin employment-fyi
```

## MCP

```json
{
  "mcpServers": {
    "employment-fyi": {
      "type": "http",
      "url": "https://employment.fyi/mcp"
    }
  }
}
```

employment.fyi is a public MCP server with no sign-in or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `layoff_rules_for_state` | Look up layoff rules for a US state. |
| `layoff_deadline_plan` | Plan the deadlines that follow a layoff. |
| `get_rule` | Get one work rule with its official source and checked date. |
| `list_rules` | List the available work rules. |
| `estimate_runway` | Estimate how long money lasts after a job ends. |
| `discrimination_filing_deadlines` | Look up deadlines for filing a discrimination claim. |
| `visa_dates_after_job_ends` | Work out key visa dates after a job ends. |
| `employment_file_help` | Get help with requesting an employment file. |
| `check_job_ad_pay` | Check the pay information in a job ad against pay disclosure rules. |
| `check_contract_clauses` | Check clauses in an employment contract. |
| `startup_equity_payout` | Estimate a startup equity payout. |
| `search_layoff_notices` | Search layoff notices. |
| `get_company_layoffs` | Get layoffs for a company. |
| `layoff_totals` | Get layoff totals. |
| `estimate_equity_tax_and_ptew` | Estimate equity tax and the post-termination exercise window. |
| `get_perm_processing_times` | Get PERM labor certification processing times. |
| `get_topic_guide` | Get a guide to a topic. |
| `search_site` | Search employment.fyi. |

## Docs

- Website: https://employment.fyi
- MCP server: https://employment.fyi/mcp

Logo is the employment.fyi logo from the vendor's plugin submission.

## License

MIT
