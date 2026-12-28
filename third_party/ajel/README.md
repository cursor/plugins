# Ajel

Cursor plugin that connects agents to [Ajel](https://ajel.sa) through Ajel's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search and explore breaking Saudi, regional, and global news from Ajel in 10 languages. Access the latest headlines, search published articles, explore Saudi government service guides, and retrieve original source links. Free, read-only access with no registration or API key required.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Ajel**.
3. Click **Install**.

Or run `/add-plugin ajel` in chat.

## MCP

```json
{
  "mcpServers": {
    "ajel": {
      "type": "http",
      "url": "https://mcp.ajel.sa/mcp"
    }
  }
}
```

No sign-in, client ID or API key is needed. All tools are read-only.

## What agents can do

| Tool | What it does |
| --- | --- |
| `search_news` | Search published Ajel (صحيفة عاجل, Saudi news) articles by words in the headline or summary, newest first. Returns titles, summaries, canonical URLs and publish dates |
| `get_latest_news` | Latest published news from Ajel, newest first, optionally limited to one section |
| `list_sections` | List the news sections (categories) of an Ajel edition, with the section value to pass to `get_latest_news` |
| `get_article` | Look up one published Ajel article by its URL. Returns metadata, summary, canonical URL and a Markdown URL with the full text in the language of the article |
| `list_guides` | List Ajel's published evergreen service guides: Arabic explainers of Saudi government programs and services with verified key facts and official sources |
| `get_guide` | Read one published Ajel service guide by its slug: key facts with official sources and verification dates, the guide's sections as text, FAQ, official source links and the latest related Ajel news |

## Docs

- Website: https://ajel.sa
- Server URL: https://mcp.ajel.sa/mcp

Logo is the Ajel logo from the vendor's plugin submission.

## License

MIT
