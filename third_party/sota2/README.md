# SOTA2

Cursor plugin that connects agents to [SOTA2](https://www.sota2.com/) through SOTA2's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find and compare AI solutions by industry and task. Look up public company/product profiles, reported compliance disclosures, integrations and funding. Reported claims and estimates are labeled; missing data remains unknown. No account, API key, payment or write actions.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **SOTA2**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin sota2` in chat.

## MCP

```json
{
  "mcpServers": {
    "sota2": {
      "type": "http",
      "url": "https://www.sota2.com/mcp"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. SOTA2's server answers without sign-in, so there is nothing to configure. If SOTA2 adds sign-in later, Cursor prompts for it when the plugin connects.

## What agents can do

| Category | Tools |
| --- | --- |
| Company discovery | `find_ai_companies`, `search_companies`, `get_company` |
| Solution rankings | `find_ai_solutions`, `get_solution_rankings` |
| Directories | `list_industries`, `list_tasks` |

## Docs

- Website: https://www.sota2.com/
- Server URL: https://www.sota2.com/mcp

Logo is the SOTA2 logo from the vendor's plugin submission.

## License

MIT
