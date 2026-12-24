# Perigon

Cursor plugin that connects agents to [Perigon](https://perigon.io) through Perigon's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search, monitor, and analyze the world's news in real time: news articles and stories, journalists, sources, companies, and people, sentiment and coverage stats, and Perigon monitors and Signal Insights.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Perigon**.
3. Click **Install**, then complete the Perigon sign-in prompt.

Or run `/add-plugin perigon` in chat.

## MCP

```json
{
  "mcpServers": {
    "perigon": {
      "type": "http",
      "url": "https://mcp.perigon.io/v1/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Perigon sign-in at `mcp.perigon.io`. Perigon supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Perigon account.

## What agents can do

| Category | Tools |
| --- | --- |
| News search | `search_news_articles`, `search_news_stories`, `search_story_history`, `search_vector_news`, `get_location_news`, `summarize_news` |
| Companies and people | `search_companies`, `get_company_news`, `search_people`, `get_person_news` |
| Journalists, sources, and topics | `search_journalists`, `search_sources`, `search_topics` |
| Wikipedia | `search_wikipedia`, `search_vector_wikipedia` |
| Stats | `get_avg_sentiment`, `get_article_counts`, `get_top_entities`, `get_top_people`, `get_top_companies` |
| Monitors | `list_monitors`, `get_monitor`, `get_monitor_events`, `get_monitor_newsletters`, `get_monitor_summaries`, `create_monitor`, `set_monitor_status` |
| Signal Insights | `signal_insights_create_workspace`, `signal_insights_search_signals`, `signal_insights_read_signal`, `signal_insights_list_newsletters`, `signal_insights_read_newsletter`, `signal_insights_export_events`, `signal_insights_execute_code`, `signal_insights_preview_chart` |
| Signal Insights workspace files | `signal_insights_shell`, `signal_insights_list_files`, `signal_insights_grep`, `signal_insights_read_file`, `signal_insights_write_file`, `signal_insights_str_replace` |
| Account | `get_api_access` |

## Docs

- Website: https://perigon.io
- Server URL: https://mcp.perigon.io/v1/mcp

Logo is Perigon's mark from the vendor's plugin submission.

## License

MIT
