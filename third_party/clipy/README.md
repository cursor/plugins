# Clipy

Cursor plugin that connects agents to [Clipy](https://clipy.online) through Clipy's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Clipy lets your agent watch screen recordings. Paste a Clipy link and it reads the transcript, summary and key moments with frames, then answers questions, writes a bug report or drafts a how-to guide. Connect a Clipy account to search your recordings by what was said and jump to the moment, read console errors captured with a bug recording, tidy your library, or turn a recording into a Jira, Linear or Asana item. Read-only access is the default, and it cannot delete a recording.

## Install

In Cursor, open **Settings -> Plugins**, search for **Clipy**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin clipy
```

## MCP

```json
{
  "mcpServers": {
    "clipy": {
      "type": "http",
      "url": "https://clipy.online/api/mcp"
    }
  }
}
```

Clipy supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Clipy account.

## What agents can do

### Search and Browse Recordings

| Tool | Description |
| --- | --- |
| `search_memory` | Search all screen recordings and imported videos at once and return the exact moments that match |
| `search_recordings` | Search screen recordings by keyword in the title and description |
| `list_recordings` | List the most recent screen recordings, newest first |
| `list_folders` | List folders with their IDs and the number of recordings in each |

### Read a Recording

| Tool | Description |
| --- | --- |
| `get_recording` | Get a recording's metadata, including title, description, duration, and processing status |
| `get_transcript` | Get a recording's full transcript with timestamped segments and plain text |
| `get_summary` | Get a recording's AI summary with a TL;DR, key points, and action items |
| `get_key_moments` | Get a recording's timestamped key moments with captions and frame images |

### Bug Recording Evidence

| Tool | Description |
| --- | --- |
| `get_browser_diagnostics` | Get redacted console output, uncaught errors, and network requests captured with a bug recording |
| `get_interactions` | Get a page of interaction evidence, such as clicks, drags, scrolls, and highlights |

### Context Documents

| Tool | Description |
| --- | --- |
| `list_context_documents` | List YouTube videos and local video files imported into Clipy |
| `read_context_document` | Read one context document in full, including its source, tags, and timestamped transcript |

### Integrations

| Tool | Description |
| --- | --- |
| `list_integrations` | List the tools recordings can be sent to (Jira, Confluence, Linear, Asana) and whether each is connected |

## Docs

- Website: https://clipy.online
- MCP Server URL: https://clipy.online/api/mcp

Logo is the Clipy logo from the vendor's plugin submission.

## License

MIT
