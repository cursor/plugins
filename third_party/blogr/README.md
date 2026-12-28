# blogr

Cursor plugin that connects agents to [blogr](https://blogr.ai) through blogr's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Check your SEO content, approve titles, plan your calendar and edit articles in blogr.ai, right from Grok. Review how your websites and articles perform, manage keywords and article ideas, and keep your topical map and publishing schedule on track.

## Install

In Cursor, open **Settings -> Plugins**, search for **blogr**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin blogr`.

## MCP

```json
{
  "mcpServers": {
    "blogr": {
      "type": "http",
      "url": "https://blogr.ai/mcp"
    }
  }
}
```

blogr supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own blogr.ai account.

## What agents can do

| Tool | Description |
| --- | --- |
| `add_article_idea` | Add a new article idea to a website |
| `add_keywords` | Add target keywords to a website |
| `approve_titles` | Approve suggested article titles |
| `decline_titles` | Decline suggested article titles |
| `get_article` | Get the details and content of an article |
| `get_article_impact` | Get the SEO impact of an article |
| `get_performance` | Get search performance for a website |
| `get_topical_map` | Get the topical map for a website |
| `get_usage` | Get your blogr plan usage |
| `get_website_overview` | Get an overview of a website |
| `list_articles` | List articles for a website |
| `list_opportunities` | List content opportunities for a website |
| `list_websites` | List the websites in your blogr account |
| `mark_page_published_outside` | Mark a page as published outside blogr |
| `move_topical_map_page` | Move a page within the topical map |
| `reschedule_article` | Change when an article is scheduled to publish |
| `unpublish_article` | Unpublish an article |
| `update_article` | Edit an article |
| `update_excluded_paths` | Update the paths excluded from a website |

## Docs

- Website: https://blogr.ai
- Server URL: https://blogr.ai/mcp

Logo is the blogr logo from the vendor's plugin submission.

## License

MIT
