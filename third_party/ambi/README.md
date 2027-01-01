# Ambi

Cursor plugin that connects agents to [Ambi](https://www.ambi.ai) through Ambi's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect your AI assistant to your Ambi memory: search saved memories, Listening recaps, transcripts, notes, and action items, and propose new memories for your approval. Ten of the eleven tools are read-only; ambi_propose_memory only creates a pending draft you confirm in Ambi.

## Install

Open Cursor Settings -> Plugins, search for **Ambi**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin ambi
```

## MCP

```json
{
  "mcpServers": {
    "ambi": {
      "type": "http",
      "url": "https://api.ambi.ai/external-agent/mcp"
    }
  }
}
```

Ambi requires OAuth sign-in with an Ambi account. The server supports dynamic client registration, so there is no client ID or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `ambi_search_memory` | Search recaps and saved memories by meaning, in any language. |
| `ambi_get_memory` | Read one Ambi memory or completed Listening recap. |
| `ambi_propose_memory` | Submit a draft of a new Ambi memory that is saved only after the user confirms it. |
| `ambi_search_transcripts` | Search for words and phrases spoken across Listening sessions, with optional filters for date, speaker, and recording. |
| `ambi_read_transcript` | Read one session's transcript as speaker turns from a chosen point. |
| `ambi_search_notes` | Search the recaps, chapters, outlines, live points, and timelines Ambi wrote about sessions. |
| `ambi_get_recap` | Read one session's recap, including its title, summary, notes, and next steps. |
| `ambi_get_notes` | Read one session's chapters, outline, live points, or episodes. |
| `ambi_list_recordings` | List Listening sessions newest first, with title, start time, duration, and a one-line summary. |
| `ambi_list_timeline` | List what Ambi surfaced during sessions, such as suggested tasks, to-dos, captures, and routine results. |
| `ambi_list_action_items` | List to-dos recorded in recaps and, optionally, next steps suggested by Ambi. |

## Docs

- Website: https://www.ambi.ai
- MCP server: https://api.ambi.ai/external-agent/mcp

Logo is the Ambi logo provided by Ambi.

## License

MIT
