# Green Room

Cursor plugin that connects agents to [Green Room](https://getgreenroom.net) through Green Room's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Greenroom is team chat for church worship and production teams: chat, this Sunday's plan, SOPs, checklists and the calendar in one place. Reads your chats, people, plan, calendar, checklists and SOPs, and sends messages and replies as you, marked as sent via Grok.

## Install

Open Cursor Settings -> Plugins, search for **Green Room**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin green-room`.

## MCP

```json
{
  "mcpServers": {
    "green-room": {
      "type": "http",
      "url": "https://app.getgreenroom.net/mcp"
    }
  }
}
```

Green Room supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Green Room account and chooses their team.

## What agents can do

### Service plans, calendar and team

| Tool | Description |
| --- | --- |
| `sunday_plan` | Read this week's order of service from Planning Center, with times, songs, keys, leaders and notes. |
| `calendar` | View upcoming services, team events and special events. |
| `list_people` | List everyone on the team and their role. |
| `whoami` | Check your name, team, role and today's date. |
| `add_event` | Add a calendar event (admin). |

### Team chat

| Tool | Description |
| --- | --- |
| `list_chats` | List readable channels, group chats, DMs and Sunday chats with unread counts. |
| `read_chat` | Read messages in a chat, oldest to newest. |
| `search_messages` | Search messages by keyword. |
| `send_message` | Post a message as you in a chat or reply in a thread, marked as sent via Grok. |

### Docs, SOPs and checklists

| Tool | Description |
| --- | --- |
| `list_docs` | List the team's docs and SOPs. |
| `read_doc` | Read one doc or SOP, including its steps and text. |
| `save_sop` | Add or update an SOP (admin). |
| `delete_sop` | Remove an SOP (admin). |
| `list_checklists` | List the team's checklists and completion state for a day. |
| `save_checklist` | Add or update a checklist (admin). |

## Docs

- Website: https://getgreenroom.net
- MCP Server URL: https://app.getgreenroom.net/mcp

Logo is the Green Room logo from the vendor's plugin submission.

## License

MIT
