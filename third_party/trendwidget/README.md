# TrendWidget

Cursor plugin that connects agents to [TrendWidget](https://www.trendwidget.app) through TrendWidget's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Live trending searches for Korea, the US and Japan, refreshed about every 10 minutes, with a short summary of why each keyword is trending, related news and breaking headlines. Read-only, no sign-in.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **TrendWidget**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin trendwidget` in chat.

## MCP

```json
{
  "mcpServers": {
    "trendwidget": {
      "type": "http",
      "url": "https://api.trendwidget.app/mcp"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. The server answers without sign-in; when this plugin was added, a read-only `get_trending_keywords` call worked with no credentials. If TrendWidget adds sign-in later, Cursor prompts for it when the plugin connects.

## What agents can do

| Category | Tools |
| --- | --- |
| Trending searches | `get_trending_keywords`, `search_keyword` |
| Breaking news | `get_breaking_news` |

## Docs

- Website: https://www.trendwidget.app
- MCP docs: https://www.trendwidget.app/en/mcp
- Server URL: https://api.trendwidget.app/mcp

Logo is the TrendWidget logo from the vendor's plugin submission.

## License

MIT
