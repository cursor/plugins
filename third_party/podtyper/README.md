# Podtyper

Cursor plugin that connects agents to [Podtyper](https://www.podtyper.com) through Podtyper's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Turn a Spotify, Apple Podcasts, YouTube, or direct audio link into a transcript. Podtyper labels who spoke when and infers speaker names. Track progress, search transcripts and read timestamped excerpts and saved insights.

Sign in with your Podtyper account to access your library and check your balance. Only submit audio you have the right to transcribe.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Podtyper**.
3. Click **Install**, then complete the Podtyper sign-in prompt.

Or run `/add-plugin podtyper` in chat.

## MCP

```json
{
  "mcpServers": {
    "podtyper": {
      "type": "http",
      "url": "https://worker.podtyper.com/mcp"
    }
  }
}
```

Podtyper supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Podtyper account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account | `get_credits` |
| Transcription jobs | `start_transcription`, `get_job_status` |
| Library and search | `list_transcriptions`, `search`, `fetch`, `get_transcript_segments`, `get_transcript_insights` |

## Docs

- Website: https://www.podtyper.com
- Server URL: https://worker.podtyper.com/mcp

Logo is the Podtyper logo from the vendor's plugin submission.

## License

MIT
