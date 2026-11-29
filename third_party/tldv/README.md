# tl;dv

Cursor plugin that connects agents to [tl;dv](https://tldv.io), the AI meeting recorder and notetaker, through tl;dv's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search the signed-in user's meeting library by keyword, date, or participant; pull speaker-labeled transcripts and AI-generated notes; read meeting details such as date, duration, and attendees; and extract action items, decisions, and summaries across Google Meet, Zoom, Microsoft Teams, and in-person recordings.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **tl;dv** (or **tldv**).
3. Click **Install**, then complete the tl;dv sign-in prompt and grant access.

Or run `/add-plugin tldv` in chat.

## MCP

```json
{
  "mcpServers": {
    "tldv": {
      "type": "http",
      "url": "https://mcp.tldv.io/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against tl;dv's authorization server at `keycloak.tldv.io` (realm `mcp.tldv.io`). Cursor registers itself and prompts for tl;dv sign-in when the plugin connects, so there is no API key or client ID to configure. The server requests the `mcp:tools` scope. Each user signs in with their own tl;dv account, and the connection only reaches meetings that user can see in tl;dv.

## Before you connect

You need a tl;dv account on the **Pro** plan or higher; free accounts see an upgrade prompt instead of the connect option. On Team and Enterprise workspaces an Owner or Primary Owner may first need to enable the connector under **Organization settings → Connectors**, after which each person authenticates their own tl;dv account. The consent screen lists the access it requests: meeting metadata, meeting transcripts, and meeting notes.

## What agents can do

| Area | Tools |
| --- | --- |
| Find meetings | `search-meetings` — find meetings by keyword, date, or participant |
| Transcripts | `get-meeting-transcript` — full speaker-labeled transcript for one meeting |
| Notes | `get-meeting-notes` — AI-generated notes for one meeting, organized by topic |
| Meeting details | `get-meeting-metadata` — date, duration, and attendees for one meeting by ID |
| Account | `get-user-profile` — the signed-in tl;dv user's profile |

tl;dv documents these five tools for the hosted server at the time of writing. The hosted server is the source of truth for tool names and schemas. Call `get-user-profile` as a read-only smoke test after connecting.

## Notes

- Every tool is read-only. The server cannot create, rename, edit, or delete meetings, recordings, transcripts, or notes in your tl;dv account.
- Searches run over the meetings the signed-in user can access in tl;dv; a typical flow is `search-meetings` first, then `get-meeting-transcript` or `get-meeting-notes` for each meeting ID.
- Transcripts and notes can contain customer and employee conversations. Treat the output as confidential and avoid pasting it into places where it does not belong.
- tl;dv also publishes an open-source, self-hosted MCP server (`tldv-public/tldv-mcp-server`) that uses an API key and requires a Business or Enterprise plan; this plugin uses the hosted OAuth server instead.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- tl;dv MCP help article: https://intercom.help/tldv/en/articles/15322415-mcp
- Connecting meeting notes over MCP (tool list): https://tldv.io/blog/how-to-connect-meeting-notes-to-claude-with-mcp/
- tl;dv API reference: https://doc.tldv.io
- Server URL: https://mcp.tldv.io/mcp

Logo is tl;dv's official app icon, the apple-touch icon published on tldv.io.

## License

MIT
