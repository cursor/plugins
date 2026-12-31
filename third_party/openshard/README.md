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

Openshard supports OAuth with dynamic client registration (read-only access), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `explore_relationships` | Explore how Receipts, agents, models, repositories, files, and checks connect. |
| `find_relevant_receipts` | Find earlier Receipts that relate to a coding task. |
| `get_insights` | View metrics and findings across your Receipts, with the Receipts that support them. |
| `get_learning_context` | View recent check history for similar tasks in one repository. |
| `get_profile` | See which Openshard organization is connected. |
| `get_receipt` | View one Receipt in detail, including files, checks, usage, and cost. |
| `list_receipts` | List recent Receipts, optionally by repository or agent. |
| `receipt_card` | View a Receipt as a card. |
| `show_answer` | Show an answer about agent work as a card with figures from your Receipts. |

## Docs

- Website: https://openshard.dev
- MCP server: https://api.openshard.dev/mcp

Logo is the Openshard logo provided by Openshard.

## License

MIT
