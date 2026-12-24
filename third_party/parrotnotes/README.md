# ParrotNotes

Cursor plugin that connects agents to [ParrotNotes](https://parrotnotes.app) through ParrotNotes's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search and summarize your ParrotNotes meeting notes. Ask what a client committed to, pull action items from your latest site visit or client meeting, find every note under a label, or save a summary back to the note.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **ParrotNotes**.
3. Click **Install**, then complete the ParrotNotes sign-in prompt.

Or run `/add-plugin parrotnotes` in chat.

## MCP

```json
{
  "mcpServers": {
    "parrotnotes": {
      "type": "http",
      "url": "https://mcp.parrotnotes.app/mcp"
    }
  }
}
```

Auth is OAuth through ParrotNotes sign-in. ParrotNotes supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own ParrotNotes account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account | `get_subscription_status` |
| Notes | `get_note`, `search_notes`, `get_recent_notes` |
| Labels | `get_note_labels`, `get_user_labels`, `get_notes_by_label` |
| Insights | `get_note_insights`, `save_note_insight` |

## Docs

- Website: https://parrotnotes.app
- Server URL: https://mcp.parrotnotes.app/mcp

Logo is the ParrotNotes logo from the vendor's plugin submission.

## License

MIT
