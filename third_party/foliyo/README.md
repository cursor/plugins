# Foliyo

Cursor plugin that connects agents to [Foliyo](https://foliyo.io) through Foliyo's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Turn AI work into client-ready deliverables. Foliyo helps consultants, agencies and teams publish reports, proposals and presentations as branded, hosted pages directly from their AI tools. Give the thinking behind your work the presentation it deserves, with your brand or your client's brand, controlled sharing, stable links and engagement reporting. The connector is free; a Foliyo account is required. Foliyo offers a Free plan and optional Pro at $29 per workspace/month or $290/year. Operated by Celeria Partners FZCO, UAE.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Foliyo**.
3. Click **Install**, then complete the Foliyo sign-in prompt.

Or run `/add-plugin foliyo` in chat.

## MCP

```json
{
  "mcpServers": {
    "foliyo": {
      "type": "http",
      "url": "https://foliyo.io/mcp"
    }
  }
}
```

Foliyo supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Foliyo account.

## What agents can do

### Pages & Publishing

| Tool | Description |
| --- | --- |
| `prepare_foliyo` | Prepare content for publishing with Foliyo |
| `preflight_html` | Check HTML before publishing |
| `publish_html` | Publish HTML as a hosted page |
| `list_pages` | List pages |
| `get_page` | Get page details |
| `delete_page` | Delete a page |
| `export_pdf` | Export a page as a PDF |

### Revisions & Review Notes

| Tool | Description |
| --- | --- |
| `list_revisions` | List a page's revisions |
| `get_revision` | Get a specific revision |
| `restore_revision` | Restore an earlier revision |
| `add_review_notes` | Add review notes to a page |
| `resolve_note` | Mark a review note as resolved |
| `delete_note` | Delete a review note |

### Projects & Brand

| Tool | Description |
| --- | --- |
| `get_project` | Get project details |
| `save_project` | Create or update a project |
| `delete_project` | Delete a project |
| `brand_guide` | Read a brand guide |
| `save_guide` | Create or update a brand guide |
| `delete_guide` | Delete a brand guide |

### Sharing & Reporting

| Tool | Description |
| --- | --- |
| `get_audience` | Get audience details |
| `save_audience` | Create or update an audience |
| `delete_audience` | Delete an audience |
| `list_senders` | List senders |
| `get_sender` | Get sender details |
| `save_sender` | Create or update a sender |
| `delete_sender` | Delete a sender |
| `find_link` | Find a share link |
| `link_report` | Get an engagement report for a link |
| `revoke_recipient` | Revoke a recipient's access |

## Docs

- Website: https://foliyo.io
- Server URL: https://foliyo.io/mcp

Logo is the Foliyo logo from the vendor's plugin submission.

## License

MIT
