# Agile Growth Labs

Cursor plugin that connects agents to [Agile Growth Labs](https://agilegrowthlabs.com/for-agents) through Agile Growth Labs' hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Read-only AI workflow tools, context tax, and client capacity calculators from Agile Growth Labs.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Agile Growth Labs**.
3. Click **Install**.

Or run `/add-plugin agile-growth-labs` in chat.

## MCP

```json
{
  "mcpServers": {
    "agile-growth-labs": {
      "type": "http",
      "url": "https://connect.agilegrowthlabs.com/discovery"
    }
  }
}
```

Agile Growth Labs is a public read-only MCP server, so there is no client ID or API key to configure. The server also supports OAuth with dynamic client registration.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_ai_workflow_tools` | Search Agile Growth Labs' curated directory of AI workflow tools for client-serving businesses, growth teams, and enterprise organizations. |
| `calculate_ai_context_tax` | Calculate the weekly hours and annual dollar cost lost when a team re-pastes client context across separate AI chats. |
| `calculate_client_capacity` | Estimate how many active client accounts a service team can handle without hiring, plus the revenue ceiling and 30% and 50% prep-time reduction scenarios. |
| `get_agl_verified_results` | Get published, verified client outcomes from Agile Growth Labs, with links to its proof page. |
| `get_ai_os_setup_guide` | Explain how Agile Growth Labs and The AGL AI Operating System, its free transferable operating system, work. |
| `run_ai_workflow_diagnostic` | Run a 3-minute AI workflow diagnostic from weekly recurring tasks, handoff count, and review bottlenecks, and get a waste score. No sign-in needed. |

## Docs

- Website: https://agilegrowthlabs.com/for-agents
- Server URL: https://connect.agilegrowthlabs.com/discovery

Logo is the Agile Growth Labs logo from the vendor's plugin submission.

## License

MIT
