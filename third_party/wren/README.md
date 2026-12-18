# Wren

Cursor plugin that connects agents to [Wren](https://www.wrenapp.ai) through Wren's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Wren gives Grok handwriting. Ask it to write a page for your notebook, draw a diagram, sketch a graph, or work through a problem step by step, and Wren puts it in your notes as real ink, the kind you can edit, move, and write on top of. It even handles Arabic handwriting, right to left, with the letters joined up properly. You connect your Wren account once, then you can create notes, find old ones, and keep everything organized from inside Grok. It works on iPad and on the web, and it is already listed in the official MCP Registry as ai.wrenapp/wren.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Wren**.
3. Click **Install**, then complete the Wren sign-in prompt.

Or run `/add-plugin wren` in chat.

## MCP

```json
{
  "mcpServers": {
    "wren": {
      "type": "http",
      "url": "https://mcp.wrenapp.ai/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Wren sign-in. Wren supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Wren account.

## What agents can do

| Category | Tools |
| --- | --- |
| Write | `write_notebook_page`, `draw_figure` |
| Notes | `list_recent_notebooks`, `list_notes`, `get_note`, `get_note_preview_pages`, `record_preview_event` |
| Account | `connect_account`, `get_profile` |

## Docs

- Website: https://www.wrenapp.ai
- Server URL: https://mcp.wrenapp.ai/mcp

Logo is the Wren logo from the vendor's plugin submission.

## License

MIT
