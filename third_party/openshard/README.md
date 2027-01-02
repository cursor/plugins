# Openshard

Cursor plugin that connects agents to [Openshard](https://openshard.dev) through Openshard's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about the work your AI coding agents did: what changed, which checks passed and what it cost. Openshard keeps a Receipt for each piece of agent work, and this connects those Receipts to your chat. Compare agents, models and repositories, see spend over time, find runs that failed their checks, or open one Receipt. It only reads.

## Install

Open Cursor Settings -> Plugins, search for **Openshard**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin openshard
```

## MCP

```json
{
  "mcpServers": {
    "openshard": {
      "type": "http",
      "url": "https://api.openshard.dev/mcp"
    }
  }
}
```

Openshard requires OAuth sign-in with an Openshard account.

## What agents can do

| Tool | Description |
| --- | --- |
| `get_profile` | Check which Openshard organisation is connected. |
| `list_receipts` | List recent AI coding-agent work, filtered by repository or agent. |
| `get_receipt` | View one agent run's control decisions, files, verification, usage, cost, and developer steering. |
| `find_relevant_receipts` | Find past Receipts whose task, repository, or agent overlaps with a new task. |
| `get_insights` | View metrics and findings about agent work, with sample sizes and supporting Receipts. |
| `get_learning_context` | Read recent completed check history for similar tasks in one repository. |
| `explore_relationships` | Explore how Receipts, agents, models, repositories, files, checks, and results connect. |
| `show_answer` | Answer a question about agent work with figures from your Receipts, shown as a visual card or text. |

## Docs

- Website: https://openshard.dev
- MCP server: https://api.openshard.dev/mcp

Logo is the Openshard logo provided by Openshard.

## License

MIT
