# Lexplio

Cursor plugin that connects agents to [Lexplio](https://lexplio.com/connect) through Lexplio's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Lexplio reviews leases, job offers and other contracts in plain English inside Grok Bot. Sign in with a Lexplio account to get a grade, risk score and quoted red flags, find renewal and notice deadlines with a calendar file, compare two versions clause by clause, track negotiation rounds, keep a clause watchlist, and draft a Word redline with tracked changes plus a counter-offer email that is never sent for you. Educational tool, not legal advice.

## Install

Open Cursor Settings -> Plugins, search for **Lexplio**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin lexplio
```

## MCP

```json
{
  "mcpServers": {
    "lexplio": {
      "type": "http",
      "url": "https://mcp.lexplio.com"
    }
  }
}
```

Lexplio requires OAuth sign-in with a Lexplio account.

## What agents can do

| Tool | Description |
| --- | --- |
| `review_contract` | Review a lease, job offer, HOA document, or other agreement for a grade, risk score, quoted red flags, and matches with your clause watchlist. May use a purchased review or your free preview. |
| `analyze_contract` | Analyze a contract of any type you describe for a grade, risk score, quoted red flags, hidden fees, and negotiation suggestions. May use a purchased review or your free preview. |
| `list_reports` | List the reviews your assistant ran in the last 48 hours. |
| `get_report` | View a saved review. Reports are kept for up to 48 hours. |
| `ask_lio` | Ask a question about a saved report or contract text (Lexplio Pro). |
| `compare_contract_versions` | Compare two versions of a contract clause by clause, with whether each change is better or worse for the person signing. |
| `extract_key_dates` | Find deadlines, renewal and notice dates, and payment dates, with an `.ics` calendar file. |
| `generate_redline_package` | Draft a Word redline with tracked changes and a counter-offer email. Nothing is sent. |
| `log_negotiation_round` | Save a round of a contract negotiation and the status of each point. |
| `get_negotiation_thread` | View a saved negotiation's rounds, open and settled points, and suggested next move, or list recent ones. |
| `manage_clause_watchlist` | List, save, or delete the clauses Lexplio flags for a contract type. |
| `deep_research_start` | Start a Deep Research analysis of a contract by a panel of specialists (plans that include Deep Research). |
| `deep_research_result` | Check a Deep Research analysis and get its findings with citations. |
| `lexplio_account` | View your Lexplio account, plan, renewal date, and available features. |
| `delete_saved_agent_data` | Permanently delete the watchlists, negotiations, or reminders that assistants saved to your account, after you confirm. |

## Docs

- Website: https://lexplio.com/connect
- MCP server: https://mcp.lexplio.com

Logo is the Lexplio logo provided by Lexplio.

## License

MIT
