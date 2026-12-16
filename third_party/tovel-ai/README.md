# Tovel AI

Cursor plugin that connects agents to [Tovel AI](https://tovel.ai) through Tovel AI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connects your assistant to the meeting recordings in your Tovel account. Search recordings and transcripts, read existing summaries, decisions and risks, and review action items, with links back to the original recording. Read-only: it cannot record, upload, send messages, change tasks or delete anything. Access follows your Tovel workspace role and the permissions you approve. Requires a Tovel account with a subscription that includes assistant connections.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Tovel AI** and click Install.
3. Complete the Tovel AI sign-in prompt.

Or run `/add-plugin tovel-ai`.

## MCP

```json
{
  "mcpServers": {
    "tovel-ai": {
      "type": "http",
      "url": "https://web.tovel.ai/mcp"
    }
  }
}
```

Tovel AI supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Tovel AI account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Projects | Resolve permitted project names to IDs for recording filters. | `list_projects` |
| Recordings | Browse and search authorized recordings, read a recording's metadata, and check for new or newly processed recordings. | `show_recordings`, `search_recordings`, `get_recording`, `list_new_recordings` |
| Transcripts | Read a transcript in pages and find where words or phrases were said. | `get_transcript`, `search_transcripts` |
| Meeting notes | Read the meeting summary, decisions and risks, list action items, and get the follow-up email draft. | `get_summary`, `list_action_items`, `get_follow_up_drafts` |

## Docs

- Website: https://tovel.ai
- Server URL: https://web.tovel.ai/mcp

Logo is the Tovel AI logo from the vendor's plugin submission.

## License

MIT
