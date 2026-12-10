# Revensi LLC

Cursor plugin that connects agents to [Revensi LLC](https://revensi.com) through Revensi LLC's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Build your next AI agent from a blueprint. Revensi lets users search a free public gallery of agent blueprints, inspect their inputs, outputs, tools, and human review steps, and retrieve build briefs to adapt to their own systems. No Revensi account is needed for the public gallery.

Users can also connect a Revensi workspace to explore workflow maps, review open questions, and save approved workflow drafts.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Revensi LLC**.
3. Click **Install**, then complete the Revensi LLC sign-in prompt.

Or run `/add-plugin revensi` in chat.

## MCP

```json
{
  "mcpServers": {
    "revensi": {
      "type": "http",
      "url": "https://app.revensi.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Revensi LLC sign-in at `app.revensi.com`. Revensi LLC supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Revensi LLC account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `search_agents`, `get_agent`, `get_agent_spec`, `list_workflows`, `get_workflow`, `list_workflow_questions`, `list_connectors`, `list_resources`, `add_workflow`, `add_connector`, `remove_connector`, `remove_resource` |

## Docs

- Website: https://revensi.com
- Server URL: https://app.revensi.com/mcp

Logo is the Revensi LLC logo from the vendor's plugin submission.

## License

MIT
