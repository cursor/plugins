# Poppin

Cursor plugin that connects agents to [Poppin](https://poppin.sg) through Poppin's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find events happening in Singapore: what's on near an address, MRT station or area, what's newly listed for your interests, and full event details. Read only, no account needed.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Poppin**.
3. Click **Install**.

Or run `/add-plugin poppin` in chat.

## MCP

```json
{
  "mcpServers": {
    "poppin": {
      "type": "http",
      "url": "https://mcp.poppin.sg/mcp"
    }
  }
}
```

Poppin is a public read-only MCP server with no account or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_events` | Search events happening in Singapore in a time window, near a place, or island-wide. |
| `whats_new` | List events newly listed on Poppin matching interests, newest first. |
| `surprise_me` | Return one random upcoming event in Singapore. |
| `get_events` | Get full details and current status of specific events with every upcoming date. |

## Docs

- Website: https://poppin.sg
- Server URL: https://mcp.poppin.sg/mcp

Logo is the Poppin logo from the vendor's plugin submission.

## License

MIT
