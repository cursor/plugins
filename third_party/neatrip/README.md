# Neatrip

Cursor plugin that connects agents to [Neatrip](https://neatrip.app) through Neatrip's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Read and update your trips in Neatrip: plans, bookings, costs and packing lists. Fill an empty day, add a booking from its confirmation, see who owes what, or tick things off as you pack. Every change is checked before it is saved and can be undone for 30 days. Needs a free Neatrip account; 18 and over.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Neatrip**.
3. Click **Install**, then complete the Neatrip sign-in prompt.

Or run `/add-plugin neatrip` in chat.

## MCP

```json
{
  "mcpServers": {
    "neatrip": {
      "type": "http",
      "url": "https://neatrip.app/mcp"
    }
  }
}
```

Neatrip supports dynamic client registration (DCR) and CIMD, so there is no client ID or API key to configure. Each person signs in with their own Neatrip account.

## What agents can do

### Trips and Saved Items

| Tool | Description |
| --- | --- |
| `list_trips` | List your Neatrip trips |
| `get_trip` | Read details of a specific trip |
| `list_saves` | List saved trip items and places |
| `plan_fields` | Inspect available trip plan fields |

### Trip Changes

| Tool | Description |
| --- | --- |
| `check_changes` | Validate proposed trip changes before saving |
| `save_changes` | Save validated trip updates, undoable for 30 days |
| `undo_changes` | Undo previously saved trip changes |

## Docs

- Website: https://neatrip.app
- MCP Server URL: https://neatrip.app/mcp

Logo is the Neatrip logo from the vendor's plugin submission.

## License

MIT
