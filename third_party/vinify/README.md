# Vinify AS

Cursor plugin that connects agents to [Vinify AS](https://vinify.app) through Vinify AS's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Manage your restaurant wine list or private wine cellar in plain language: search stock, add wines from invoices, update prices and log tasting notes.

## Install

Open Cursor Settings -> Plugins, search for **Vinify AS**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin vinify`.

## MCP

```json
{
  "mcpServers": {
    "vinify": {
      "type": "http",
      "url": "https://ai-ws.vinify.app/mcp"
    }
  }
}
```

Vinify AS supports OAuth 2.1 with Client ID Metadata Document (CIMD) and PKCE, so there is no client ID or API key to configure. Each person signs in with their own Vinify account.

## What agents can do

The server exposes 24 tools:

| Category | Tools |
| --- | --- |
| Account and cellar overview | `whoami`, `list_cellars`, `cellar_summary`, `cellar_history`, `list_locations`, `list_cellar_filters`, `list_wine_list_categories`, `get_settings`, `set_settings`, `export_cellar` |
| Search and inspect wines | `list_wines`, `get_wine`, `find_wine`, `search_catalog`, `match_wines` |
| Manage inventory and notes | `add_wines`, `update_wines`, `adjust_quantity`, `move_wines`, `delete_wines`, `create_tasting_note`, `change_removal_reason`, `rename_producer`, `set_list_category` |

## Docs

- Website: https://vinify.app
- MCP server URL: `https://ai-ws.vinify.app/mcp`

Logo is the Vinify AS logo from the vendor's plugin submission.

## License

MIT
