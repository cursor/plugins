# Rankila

Cursor plugin that connects agents to [Rankila](https://rankila.com) through Rankila's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Rankila helps you run your blog from a chat. List your websites, read articles and SEO audits, write and edit draft articles and pages, add images, change article settings, and prepare automations. Rankila never publishes or deletes anything from the chat: you review the drafts and publish them yourself in Rankila.

## Install

Open Cursor Settings -> Plugins, search for **Rankila**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin rankila
```

## MCP

```json
{
  "mcpServers": {
    "rankila": {
      "type": "http",
      "url": "https://rankila.com/api/mcp"
    }
  }
}
```

Rankila requires OAuth sign-in with a Rankila account.

## What agents can do

### Websites and audits

| Tool | Description |
| --- | --- |
| `list_sites` | List the websites in your Rankila account. |
| `get_latest_seo_audit` | Read a website's latest saved SEO audit, with its score, totals, and most severe issues. |

### Articles and pages

| Tool | Description |
| --- | --- |
| `list_articles` | List a website's articles or fixed pages, newest first. |
| `get_article` | Read one article or page with its full HTML content and SEO fields. |
| `create_draft_article` | Save a new article or fixed page as a draft. |
| `update_draft_article` | Change the text, SEO fields, slug, category, or tags of a draft. |
| `add_image` | Save an image to the website's media library and place it in a draft. |

### Article settings

| Tool | Description |
| --- | --- |
| `get_article_settings` | Read the settings Rankila uses when its own AI writes articles for a website. |
| `update_article_settings` | Change a website's default settings for the articles Rankila writes from now on. |

### Automations

| Tool | Description |
| --- | --- |
| `list_automations` | List a website's automations, with status, schedule, and last run. |
| `get_automation` | Read one automation's settings, waiting topics, and started topics. |
| `create_automation` | Set up an automation that writes articles for a website, on a schedule or on demand. |
| `update_automation` | Change an existing automation. |

## Docs

- Website: https://rankila.com
- MCP server: https://rankila.com/api/mcp

Logo is the Rankila logo from the vendor's plugin submission.

## License

MIT
