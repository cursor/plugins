# TalkMemo

Cursor plugin that connects agents to [TalkMemo](https://talkmemo.me) through TalkMemo's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

TalkMemo is a memo, to-do and calendar app (iOS, Android, Windows/macOS, web). This MCP server lets Grok search, read, create and update the user's own TalkMemo memos, to-dos, schedules, categories and boards (26 tools, OAuth 2.1, every AI change can be undone). Example: "What do I have to do tomorrow in TalkMemo?" or "Add a dentist appointment next Friday 3pm to TalkMemo."

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **TalkMemo**.
3. Click **Install**, then complete the TalkMemo sign-in prompt.

Or run `/add-plugin talkmemo` in chat.

## MCP

```json
{
  "mcpServers": {
    "talkmemo": {
      "type": "http",
      "url": "https://mcp.talkmemo.me/api/v1/mcp"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE through TalkMemo sign-in at `talkmemo.me`. TalkMemo supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own TalkMemo account.

## What agents can do

| Category | Tools |
| --- | --- |
| Context and search | `get_context`, `search_memos`, `list_categories`, `create_category`, `create_group`, `undo_operation` |
| Memos | `get_memo`, `create_memo`, `update_memo` |
| To-dos and schedules | `complete_todo`, `add_schedules`, `update_schedule`, `convert_schedule_to_todo` |
| Boards | `list_boards`, `create_board`, `get_board_guide`, `get_board_outline`, `get_board_snapshot`, `add_board_items`, `remove_board_items` |
| Timelines | `get_timeline`, `create_timeline`, `add_timeline_group`, `add_timeline_text`, `update_timeline_text` |

## Docs

- Website: https://talkmemo.me
- Server URL: https://mcp.talkmemo.me/api/v1/mcp

Logo is the TalkMemo logo from the vendor's plugin submission.

## License

MIT
