# Memoket

Cursor plugin that connects agents to [Memoket](https://memoket.ai) through Memoket's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Memoket is an AI voice recorder and companion app that turns meetings and conversations into transcripts, summaries, briefs, and action items. This MCP server gives an agent read-only access to the signed-in user's own Memoket recordings: search across transcripts, participants, titles, summaries, and action items, then pull the verbatim transcript, summary, or brief of a specific meeting. Users can ask things like "what did we agree on with the client last week" and get answers grounded in what was actually said.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Memoket**.
3. Click **Install**, then complete the Memoket sign-in prompt.

Or run `/add-plugin memoket` in chat.

## MCP

```json
{
  "mcpServers": {
    "memoket": {
      "type": "http",
      "url": "https://mcp.memoket.ai/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Memoket sign-in at `mcp.memoket.ai`. Memoket supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Memoket account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `get_conversations`, `get_transcripts_by_participant`, `get_brief`, `get_summaries`, `get_transcripts`, `list_conversations`, `search_recordings` |

## Docs

- Website: https://memoket.ai
- Server URL: https://mcp.memoket.ai/mcp

Logo is the Memoket logo from the vendor's plugin submission.

## License

MIT
