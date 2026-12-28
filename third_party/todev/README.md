# ToDev

Cursor plugin that connects agents to [ToDev](https://www.todevlist.com/connector/) through ToDev's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

ToDev is a planner for freelancers. Ask what's due today, add and move tasks, manage projects and clients, and record invoices and expenses. It never deletes anything, and it works on every ToDev plan, the free one included.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **ToDev**.
3. Click **Install**, then complete the ToDev sign-in prompt.

Or run `/add-plugin todev` in chat.

## MCP

```json
{
  "mcpServers": {
    "todev": {
      "type": "http",
      "url": "https://api.todev.app/mcp"
    }
  }
}
```

ToDev supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own ToDev account.

## What agents can do

### Tasks

| Tool | Description |
| --- | --- |
| `get_today` | See what is due today |
| `list_tasks` | List tasks |
| `create_tasks` | Create one or more tasks |
| `update_task` | Update a task |
| `reschedule_tasks` | Move tasks to new dates |
| `search` | Search ToDev |

### Projects & Clients

| Tool | Description |
| --- | --- |
| `list_projects` | List projects |
| `upsert_project` | Create or update a project |
| `list_clients` | List clients |
| `upsert_client` | Create or update a client |

### Invoices & Money

| Tool | Description |
| --- | --- |
| `list_invoices` | List invoices |
| `record_invoice` | Record an invoice |
| `update_invoice` | Update an invoice |
| `money_summary` | Get a summary of income and expenses |

### Account

| Tool | Description |
| --- | --- |
| `whoami` | Show the signed-in account |
| `set_up_company` | Set up company details |
| `get_upload_link` | Get a link for uploading a file |

## Docs

- Website: https://www.todevlist.com/connector/
- Server URL: https://api.todev.app/mcp

Logo is the ToDev logo from the vendor's plugin submission.

## License

MIT
