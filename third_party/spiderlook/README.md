# Spiderlook

Cursor plugin that connects agents to [Spiderlook](https://spiderlook.com) through Spiderlook's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Research rivals using your Spiderlook projects, stored posts, ads, website evidence, metrics, signals, and sales battlecards.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Spiderlook**.
3. Click **Install**, then complete the Spiderlook sign-in prompt.

Or run `/add-plugin spiderlook` in chat.

## MCP

```json
{
  "mcpServers": {
    "spiderlook": {
      "type": "http",
      "url": "https://api.spiderlook.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Spiderlook sign-in at `api.spiderlook.com`. Spiderlook supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Spiderlook account.

## What agents can do

| Category | Tools |
| --- | --- |
| Workspace and evidence | `list_workspace`, `query_metrics`, `query_activity`, `get_item`, `list_events`, `list_web_mentions`, `get_contacts` |
| Signals | `list_signals`, `update_signal` |
| Competitors and sources | `add_competitor`, `update_competitor`, `add_channel`, `set_source_enabled`, `remove_source`, `start_setup`, `finish_setup`, `start_scanning` |
| Projects | `create_project`, `update_project` |
| Battlecards | `get_battlecard`, `generate_battlecard`, `review_battlecard_suggestion`, `approve_battlecard` |
| Research reports | `list_research_reports`, `get_research_report`, `run_research` |

## Docs

- Website: https://spiderlook.com
- Server URL: https://api.spiderlook.com/mcp

Logo is the Spiderlook logo from the vendor's plugin submission.

## License

MIT
