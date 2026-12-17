# SecondInbox

Cursor plugin that connects agents to [SecondInbox](https://secondinbox.com) through SecondInbox's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Give your AI assistant its own temporary email (temp mail). It creates disposable inboxes, waits for new emails and reads them to you.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **SecondInbox** and click Install.
3. Complete the SecondInbox sign-in prompt.

Or run `/add-plugin secondinbox`.

## MCP

```json
{
  "mcpServers": {
    "secondinbox": {
      "type": "http",
      "url": "https://secondinbox.com/mcp"
    }
  }
}
```

SecondInbox supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own SecondInbox account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Inboxes | List available domains, create temporary inboxes, list the ones still receiving email, keep one alive longer, and delete one. | `list_domains`, `create_inbox`, `list_inboxes`, `extend_inbox`, `delete_inbox` |
| Emails | Check a temporary inbox for received emails and read one as plain text with full links and attachment names. | `list_emails`, `read_email` |

## Docs

- Website: https://secondinbox.com
- Server URL: https://secondinbox.com/mcp

Logo is the SecondInbox logo from the vendor's plugin submission.

## License

MIT
