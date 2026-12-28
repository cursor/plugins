# Strokes

Cursor plugin that connects agents to [Strokes](https://strokes.ink) through Strokes's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Write, edit and review texts with Strokes, a model made for writing that people read: emails, posts, articles, docs, release notes.

## Install

In Cursor, open **Settings -> Plugins**, search for **Strokes**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin strokes`.

## MCP

```json
{
  "mcpServers": {
    "strokes": {
      "type": "http",
      "url": "https://api.strokes.ink/mcp"
    }
  }
}
```

Strokes uses OAuth 2.0 with PKCE and supports both Client ID Metadata Documents (CIMD) and dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Strokes account.

## What agents can do

| Tool | What it does |
| --- | --- |
| `write_text` | Writes a new text from a request specifying audience, tone, length, and facts (supports `business`, `academic`, `marketing`, and `fiction` modes) |
| `edit_text` | Edits an existing text or `thread_id` according to your instructions and returns the revised text |
| `review_text` | Reviews an existing text or `thread_id` and explains what works and what does not, without rewriting it |

## Docs

- Website: https://strokes.ink
- MCP guide: https://docs.strokes.ink/get-started/ai-agents
- MCP server URL: https://api.strokes.ink/mcp

Logo is the Strokes logo from the vendor's plugin submission.

## License

MIT
