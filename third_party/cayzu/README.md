# Cayzu

Cursor plugin that connects agents to [Cayzu](https://www.cayzu.com/help-desk-mcp-server/) through Cayzu's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find, read, reply to and update Cayzu help desk tickets, and draft or update help center articles.

## Install

Open Cursor Settings -> Plugins, search for **Cayzu**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin cayzu
```

## MCP

```json
{
  "mcpServers": {
    "cayzu": {
      "type": "http",
      "url": "https://developer.cayzu.com/mcp"
    }
  }
}
```

Cayzu requires OAuth sign-in with a Cayzu account.

## What agents can do

| Tool | Description |
| --- | --- |
| `whoami` | Show the signed-in help desk agent, their organization, and its brands. |
| `search` | Search tickets, contacts, customers, and articles by name, email, or phrase. |
| `list_tickets` | List tickets by status, priority, team, or assignee. |
| `get_ticket` | Read one ticket with its details and latest replies. |
| `reply_to_ticket` | Add a public or private reply to a ticket. |
| `reply_to_customer` | Send the requester a public reply on a ticket, with optional email delivery. |
| `add_internal_note` | Add an internal note that only help desk agents can see. |
| `customer_ticket_history` | List recent tickets for a company or contact. |
| `create_ticket` | Create a new ticket for a requester. |
| `update_ticket` | Change a ticket's status, priority, assignee, subject, or tags. |
| `list_categories` | List knowledge base categories and their article counts. |
| `list_folders` | List the folders in a knowledge base category. |
| `search_articles` | Search knowledge base articles. |
| `get_article` | Read a knowledge base article or draft, including its translations and links. |
| `update_article` | Update an article's title, body, or SEO details, with changes to published articles going live immediately. |
| `create_article` | Save a new knowledge base article as a draft. |
| `upload_article_image` | Upload an image or PDF attachment to an article. |

## Docs

- Website: https://www.cayzu.com/help-desk-mcp-server/
- MCP server: https://developer.cayzu.com/mcp

Logo is the Cayzu logo provided by Cayzu.

## License

MIT
