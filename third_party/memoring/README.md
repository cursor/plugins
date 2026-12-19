# MemoRing

Cursor plugin that connects agents to [MemoRing](https://www.memoring.ai) through MemoRing's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search the meetings, conversations and voice memos recorded with your MemoRing smart ring: transcripts, summaries, follow-ups and saved memories. Read-only. Sign in with your MemoMind account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **MemoRing**.
3. Click **Install**, then complete the MemoRing sign-in prompt.

Or run `/add-plugin memoring` in chat.

## MCP

```json
{
  "mcpServers": {
    "memoring": {
      "type": "http",
      "url": "https://mcp.memoring.ai/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through MemoMind sign-in at `mcp.memoring.ai`. MemoRing supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own MemoMind account.

## What agents can do

| Category | Tools |
| --- | --- |
| Search | `search`, `search_memory`, `fetch`, `query_timeline` |
| Recordings and audio | `list_recent_recordings`, `get_recording_transcript`, `list_audio`, `get_audio_url`, `get_audio_urls` |
| Sessions and meetings | `list_sessions`, `get_session`, `meeting_context`, `context_pack` |
| Memories, people and entities | `get_memory`, `list_people`, `get_entity` |
| Digests | `daily_brief`, `weekly_digest` |
| Skills | `list_skills`, `get_skill` |

## Docs

- Website: https://www.memoring.ai
- Server URL: https://mcp.memoring.ai/mcp

Logo is the MemoRing logo from the vendor's plugin submission.

## License

MIT
