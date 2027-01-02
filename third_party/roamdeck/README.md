# Roamdeck

Cursor plugin that connects agents to [Roamdeck](https://roamdeck.club) through Roamdeck's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Put a trip plan on your iPhone, ask what's on, and change it, with the Roamdeck app.

## Install

Open Cursor Settings -> Plugins, search for **Roamdeck**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin roamdeck
```

## MCP

```json
{
  "mcpServers": {
    "roamdeck": {
      "type": "http",
      "url": "https://api.roamdeck.club/mcp"
    }
  }
}
```

Roamdeck requires OAuth sign-in with a Roamdeck account.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_trips` | List your trips with their dates and whether you own each one. Only trips you own can be changed. |
| `get_trip` | View one trip's plan, to-dos, reminders, ticks, and notes. Saved codes show only as saved, missing, or expired, never their value. |
| `get_trip_format` | Get the trip format guide, what not to send, and an example trip. |
| `list_recent_changes` | List what changed on a trip in the last 30 days, who changed it, and what is waiting for the owner's OK. |
| `check_changes` | Check a list of changes for problems and whether it would need the owner's OK, without saving anything. |
| `create_trip` | Create a trip you own, including its travellers and full plan. |
| `save_changes` | Save a list of changes to a trip you own, all or none. Larger removals, removals from a trip under way, and removals of items with a saved code wait for the owner's OK in the app. |
| `save_code` | Store or replace a booking reference, door code, or barcode on a trip you own. Stored codes can't be read back. |
| `undo` | Undo a change to a trip, or restore a removed item, for up to 30 days. Some undos wait for the trip owner's OK in the app. |

## Docs

- Website: https://roamdeck.club
- MCP server: https://api.roamdeck.club/mcp

Logo is the Roamdeck logo provided by Roamdeck.

## License

MIT
