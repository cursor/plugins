# QA.army

Cursor plugin that connects agents to [QA.army](https://qa.army) through QA.army's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

QA.army runs plain-language end-to-end tests against web apps and returns evidence-backed verdicts, screenshots, and live Run replays. Connect via OAuth to create or reuse Projects, author plain-language Tests, trigger Cloud Runs, inspect step evidence, and check GitHub PR verification results.

## Install

In Cursor, open **Settings -> Plugins**, search for **QA.army**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin qa-army`.

## MCP

```json
{
  "mcpServers": {
    "qa-army": {
      "type": "http",
      "url": "https://mcp.qa.army/mcp"
    }
  }
}
```

QA.army uses OAuth 2.1 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own QA.army account.

## What agents can do

| Area | Tools |
| --- | --- |
| Workspaces and account | `workspaces_list`, `account_free_tier_status` |
| Projects and tests | `projects_list`, `projects_create`, `tests_list`, `tests_get`, `tests_create`, `tests_run` |
| Runs and evidence | `runs_get`, `runs_evidence` |
| Screen graph and journeys | `screen_graph_crawl`, `screen_graph_get`, `screen_graph_get_screen`, `screen_graph_journeys` |
| Pull requests and signals | `prs_list`, `prs_get`, `signals_list`, `signals_send` |

## Docs

- Website: https://qa.army
- MCP server URL: https://mcp.qa.army/mcp

Logo is the QA.army logo from the vendor's plugin submission.

## License

MIT
