# Trabajos Online

Cursor plugin that connects agents to [Trabajos Online](https://trabajosonline.org) through Trabajos Online's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search remote jobs and hire Spanish-speaking freelancers from Latin America and Spain. Search salaried jobs, freelance projects, freelancers and gigs; read your Trabajos Online dashboard, orders, proposals and messages; and prepare job posts, proposals, offers and messages as.

## Install

In Cursor, open **Settings -> Plugins**, search for **Trabajos Online**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin trabajos-online
```

## MCP

```json
{
  "mcpServers": {
    "trabajos-online": {
      "type": "http",
      "url": "https://trabajosonline.org/mcp"
    }
  }
}
```

Trabajos Online supports OAuth 2.1 with PKCE and dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Trabajos Online account.

## What agents can do

| Tool |
| --- |
| `check_draft` |
| `get_freelancer` |
| `get_job` |
| `get_messages` |
| `get_order` |
| `list_categories` |
| `list_conversations` |
| `list_job_proposals` |
| `my_dashboard` |
| `prepare_approval` |
| `prepare_delivery` |
| `prepare_hire` |
| `prepare_job_post` |
| `prepare_message` |
| `prepare_offer` |
| `prepare_proposal` |
| `search_freelancers` |
| `search_gigs` |
| `search_jobs` |

## Docs

- Website: https://trabajosonline.org
- MCP Server: https://trabajosonline.org/mcp

Logo is the Trabajos Online logo from the vendor's plugin submission.

## License

MIT
