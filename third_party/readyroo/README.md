# ReadyRoo

Cursor plugin that connects agents to [ReadyRoo](https://readyroo.com/ai) through ReadyRoo's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Run your family's chore chart by chatting: check what each kid has left today, approve check-offs, set up repeating chores, give Roo Coins and plan the family calendar. For grown-ups using the ReadyRoo iPhone and iPad app.

## Install

In Cursor, open **Settings -> Plugins**, search for **ReadyRoo**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin readyroo`.

## MCP

```json
{
  "mcpServers": {
    "readyroo": {
      "type": "http",
      "url": "https://api.readyroo.com/api/mcp"
    }
  }
}
```

ReadyRoo supports OAuth 2.1 with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `answer_reward_request` | answer reward request |
| `approve_completion` | approve completion |
| `delete_chore` | delete chore |
| `delete_event` | delete event |
| `delete_reward` | delete reward |
| `get_calendar` | get calendar |
| `get_family` | get family |
| `get_today` | get today |
| `give_coins` | give coins |
| `reject_completion` | reject completion |
| `remove_board_message` | remove board message |
| `save_chore` | save chore |
| `save_event` | save event |
| `save_kid` | save kid |
| `save_reward` | save reward |
| `send_board_message` | send board message |

## Docs

- Website: https://readyroo.com/ai
- MCP Server: https://api.readyroo.com/api/mcp

Logo is the ReadyRoo logo from the vendor's plugin submission.

## License

MIT
