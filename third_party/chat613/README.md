# Chat613

Cursor plugin that connects agents to [Chat613](https://www.chat613.com) through Chat613's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Private messaging and scoped AI task board for families and teams. Connect Grok Bot to your private Chat613 room via OAuth 2.1 to read and reply to messages and manage your room's task board with granular per-room permissions (off, read-only, propose, or full access).

## Install

In Cursor, open **Settings -> Plugins**, search for **Chat613**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin chat613`.

## MCP

```json
{
  "mcpServers": {
    "chat613": {
      "type": "http",
      "url": "https://www.chat613.com/mcp/grok"
    }
  }
}
```

Chat613 supports OAuth 2.1 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Area | Tools |
| --- | --- |
| Messaging | `chat613_pull_messages`, `chat613_pull_group_messages`, `chat613_list_groups`, `chat613_reply`, `chat613_reply_group`, `chat613_wait_for_message` |
| Task Board | `chat613_list_tasks`, `chat613_create_task`, `chat613_update_task`, `chat613_archive_task` |

## Docs

- Website: https://www.chat613.com
- MCP server: https://www.chat613.com/mcp/grok
- Support: https://www.chat613.com/support/
- Privacy: https://www.chat613.com/privacy/
- Terms: https://www.chat613.com/terms/

Logo is the Chat613 logo from the vendor's plugin submission.

## License

MIT
