# Wabee

Cursor plugin that connects agents to [Wabee](https://wabee.chat) through Wabee's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Wabee is a shared WhatsApp inbox and messaging tool for businesses. Connect your workspace to find contacts, read chats, answer customers, send approved templates, check message delivery status, and review campaign performance. Sign in to Wabee through OAuth and choose your workspace.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Wabee**.
3. Click **Install**, then complete the Wabee sign-in prompt.

Or run `/add-plugin wabee` in chat.

## MCP

```json
{
  "mcpServers": {
    "wabee": {
      "type": "http",
      "url": "https://api.wabee.chat/mcp"
    }
  }
}
```

Wabee supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in to Wabee and chooses their workspace.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Contacts and chats | Find contacts and read chats |
| Messaging | Answer customers, send approved templates, and check message delivery status |
| Campaigns | Review campaign performance |

## Docs

- Website: https://wabee.chat
- Server URL: https://api.wabee.chat/mcp

Logo is the Wabee logo from the vendor's plugin submission.

## License

MIT
