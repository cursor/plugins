# Teleion Labs

Cursor plugin that connects agents to [Teleion Labs](https://teleionlabs.com) through Teleion Labs's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Give Grok Bot a persistent Org Brain powered by a live vector database and graph database, ready in seconds with nothing to install or manage.

- Vector + graph memory: Index your company's files, notes, docs, research, and workflows into one semantic and knowledge-graph layer so Grok Bot finds exact answers and follows relationships across your whole organization.
- Shared across every agent: Connect Grok Bot, Cursor, Claude, and your team to one live Org Brain so no chat ever starts from scratch.
- Instant free setup: Create an Org Brain in one click, no card required.

## Install

In Cursor, open **Settings -> Plugins**, search for **Teleion Labs**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin teleion-labs`.

## MCP

```json
{
  "mcpServers": {
    "teleion-labs": {
      "type": "http",
      "url": "https://app.teleionlabs.com/mcp/v1"
    }
  }
}
```

Teleion Labs uses OAuth 2.1 with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own workspace.

## What agents can do

| Area | Tools |
| --- | --- |
| Records & Governance | `record_list_active`, `record_lookup`, `record_stage_draft`, `record_template_blueprint`, `record_verify_revision` |
| Workspace Context & Files | `work_context_search`, `work_context_share`, `work_file_read`, `work_file_save` |
| Workspace Status | `workspace_usage_status` |

## Docs

- Website: https://teleionlabs.com
- MCP server URL: https://app.teleionlabs.com/mcp/v1

Logo is the Teleion Labs logo from the vendor's plugin submission.

## License

MIT
