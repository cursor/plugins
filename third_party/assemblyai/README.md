# AssemblyAI

Cursor plugin that connects agents to [AssemblyAI](https://www.assemblyai.com), the speech-to-text and speech understanding API, through AssemblyAI's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Transcribe audio and video from a public URL with speaker labels, language detection, and PII redaction; then summarize the transcript, translate it, identify speakers, pull out action items, or apply custom formatting; and delete transcripts when you are done. Usage runs on your own AssemblyAI account and is billed at your normal API rates.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **AssemblyAI**.
3. Click **Install**, then complete the AssemblyAI sign-in prompt and allow access.

Or run `/add-plugin assemblyai` in chat.

## MCP

```json
{
  "mcpServers": {
    "assemblyai": {
      "type": "http",
      "url": "https://mcp.assemblyai.com/mcp"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration against AssemblyAI's authorization server at `auth.assemblyai.com`; the sign-in and consent page is on `www.assemblyai.com/dashboard`. Cursor registers itself and prompts for AssemblyAI sign-in when the plugin connects, so there is no API key or client ID to configure. The scopes are `aai:api` (API access on your account) and `offline_access` (refresh tokens). Each user signs in with their own AssemblyAI account, and every call runs against that account.

The server also accepts an AssemblyAI API key as a Bearer token for clients without OAuth support; this plugin uses the OAuth sign-in instead, so no key is stored in Cursor.

## Before you connect

You need an AssemblyAI account. Transcription and speech understanding are billed to that account at your normal API rates, and your account's rate limits apply to every call. Audio must be reachable at a public URL: the server cannot read files from your computer, so upload the file somewhere the API can download it (or use AssemblyAI's upload endpoint and pass the resulting `upload_url`).

## What agents can do

| Tool | What it does |
| --- | --- |
| `submit_transcript` | Starts a transcription of a public audio or video URL and returns a `transcript_id`. Accepts the same options as the AssemblyAI transcript API, such as `speaker_labels`, `language_detection`, `redact_pii`, and `speech_understanding`. |
| `get_transcript` | Returns the status of a transcript, and the full results once the status is `completed`. |
| `summarize_transcript` | Summarizes a completed transcript with AssemblyAI's LLM Gateway. Styles: `bullets` (default), `paragraph`, `headline`, `action_items`, or `custom` with your own prompt. |
| `understand_transcript` | Runs Speech Understanding on a completed transcript (translation, speaker identification, custom formatting, summarization, action items) without sending the audio again. |
| `delete_transcript` | Permanently deletes a transcript and its data. Irreversible; agents should only call it when you ask. |

These are the five tools AssemblyAI documents for the hosted server. The server's source also includes `create_upload_url` (upload a local file of up to 4.5 MB) and `create_speech` (text to speech), which AssemblyAI enables per deployment, so they may or may not appear in your tool list. The hosted server is the source of truth for tool names and schemas; see [Use AssemblyAI in AI apps with the MCP server](https://www.assemblyai.com/docs/mcp-server) for the current list.

Typical flow: `submit_transcript` → poll `get_transcript` until `completed` → `summarize_transcript` or `understand_transcript` → `delete_transcript` only when you ask for cleanup. If you know what you need up front ("transcribe and translate to Spanish"), ask for it in one request so the agent sends the Speech Understanding options with `submit_transcript` and you get a single result.

## Notes

- Transcription is asynchronous; long files take longer, and the agent polls `get_transcript` until the transcript is ready.
- `submit_transcript`, `summarize_transcript`, and `understand_transcript` spend AssemblyAI credit on your account. Check the file and options before approving large or repeated jobs.
- `delete_transcript` cannot be undone.
- This is AssemblyAI's product MCP server, not the AssemblyAI docs MCP server (`https://www.assemblyai.com/docs/mcp`), which only searches documentation.
- To stop an app that signed in, revoke its connection in the AssemblyAI dashboard, or disconnect the plugin in Cursor.

## Docs

- AssemblyAI MCP server: https://www.assemblyai.com/docs/mcp-server
- Server source: https://github.com/AssemblyAI/assemblyai-mcp
- AssemblyAI docs: https://www.assemblyai.com/docs
- Server URL: https://mcp.assemblyai.com/mcp

Logo is AssemblyAI's official "A" mark, the avatar of the `AssemblyAI` GitHub organization.

## License

MIT
