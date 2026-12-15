# Nexorah Library

Cursor plugin that connects agents to [Nexorah Library](https://nexorahai.io/library/) through its hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Nexorah Library is a curated library of verified cards for software tools and working methods: app development, websites, social media content and AI coding assistants. Each card gives what the tool is for, when to use it, its current version, licence, install command, known limits, a second option, the primary source with its date, and a confidence label.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Nexorah Library**.
3. Click **Install**. Searching and opening cards work at once; sign in with Nexorah when a tool asks for it.

Or run `/add-plugin nexorah-library` in chat.

## MCP

```json
{
  "mcpServers": {
    "nexorah-library": {
      "type": "http",
      "url": "https://nexorahai.io/mcp"
    }
  }
}
```

Guest mode: `library_search` and `library_card` answer without signing in, up to 5 questions a day for each network. Every other tool asks for sign-in.

Auth is OAuth 2.1 with PKCE through Nexorah sign-in at `nexorahai.io`. The server supports dynamic client registration and client ID metadata documents, so there is no client ID or API key to configure. Each person signs in with their own Nexorah account.

## What agents can do

| Category | Tools |
| --- | --- |
| Read the library | `library_search`, `library_card`, `library_doc`, `library_context`, `library_rules` |
| Plan and review | `library_plan`, `library_review`, `library_done_check`, `library_mission`, `nexorah_start` |
| Own account | `library_me`, `prefs_get`, `prefs_set`, `library_report`, `library_my_reports`, `library_report_status`, `library_flag` |
| Private notes | `board_post`, `board_read`, `board_delete` |

It reads the library and writes only to the connected account's own data: saved preferences, private board notes, and the reports or flags the person chooses to send to the library's review queue. It never sees other members' data.

## Docs

- Website: https://nexorahai.io/library/
- Server URL: https://nexorahai.io/mcp
- Privacy: https://nexorahai.io/privacy/
- Terms: https://nexorahai.io/terms/
- Support: support@nexorahai.io
