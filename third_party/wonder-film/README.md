# Wonder

Cursor plugin that connects agents to [Wonder](https://joinwonder.film) through Wonder's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Answers how-to questions about AI filmmaking from Learn on Wonder, the home of modern filmmaking. Ask how to direct an AI film shot by shot, keep characters consistent, make footage feel cinematic, or make anime, ads and trailers, and get the masterclass, session or Jam that covers it, with a link to watch it free on joinwonder.film. Read-only, no sign-in.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Wonder**.
3. Click **Install**.

Or run `/add-plugin wonder-film` in chat.

## MCP

```json
{
  "mcpServers": {
    "wonder-film": {
      "type": "http",
      "url": "https://mcp.joinwonder.film/mcp"
    }
  }
}
```

Wonder does not need a sign-in, client ID or API key. The tools are public and read-only.

## What agents can do

| Category | Tools |
| --- | --- |
| Lessons | `search_lessons`, `list_lessons`, `get_lesson` |

## Docs

- Website: https://joinwonder.film
- Server URL: https://mcp.joinwonder.film/mcp

Logo is the Wonder logo from the vendor's plugin submission.

## License

MIT
