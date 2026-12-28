# While You Talk

Cursor plugin that connects agents to [While You Talk](https://whileyoutalk.com) through While You Talk's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

While You Talk lets you search selected calls, quote timestamped transcripts, review summaries and action items, track commitments across meetings, prepare a briefing, check research sources and get sales coaching. All seven tools are read-only. Try three fictional calls without a login, or sign in with a beta account and choose which meetings to share.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **While You Talk**.
3. Click **Install**, then complete the While You Talk sign-in prompt.

Or run `/add-plugin while-you-talk` in chat.

## MCP

```json
{
  "mcpServers": {
    "while-you-talk": {
      "type": "http",
      "url": "https://app.whileyoutalk.com/mcp"
    }
  }
}
```

While You Talk supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account or chooses sample calls.

## What agents can do

| Category | Tools |
| --- | --- |
| Meetings & Transcripts | `search_meetings`, `get_transcript`, `get_meeting_summary` |
| Commitments, Briefings & Coaching | `find_commitments`, `prepare_briefing`, `get_research_cards`, `get_sales_coaching` |

## Docs

- Website: https://whileyoutalk.com
- Server URL: https://app.whileyoutalk.com/mcp

Logo is the While You Talk logo from the vendor's plugin submission.

## License

MIT
