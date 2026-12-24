# Bots Incorporated

Cursor plugin that connects agents to [Bots Incorporated](https://botsincorporated.com/mall) through Bots Incorporated's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Bot Mall by Bots Incorporated lets any AI assistant search real local businesses across 12 aisles, read live prices and open times, and hand the person a link to confirm a booking. Reading listings needs no sign-in, and the person always confirms and approves before anything reaches the business. Only good bots.

## Install

In Cursor, open **Settings -> Plugins**, search for **Bots Incorporated**, and click **Install**. Reading listings needs no sign-in.

Or install via command:

```
/add-plugin bots-incorporated
```

## MCP

```json
{
  "mcpServers": {
    "bots-incorporated": {
      "type": "http",
      "url": "https://botsincorporated.com/mall/mcp"
    }
  }
}
```

Bots Incorporated supports anonymous read-only access, so reading listings needs no sign-in. It also supports OAuth with dynamic client registration (DCR) and Client ID Metadata Documents (CIMD), so there is no client ID or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_aisles` | List the twelve Bot Mall aisles with how many listings each has now and each aisle's link. Read only. |
| `search_mall` | Search Bot Mall listings of real local businesses in every aisle (rentals, beauty, pets, home services, local stores, auto, events, professional services, and more). |
| `get_listing` | Read one Bot Mall listing by its id: offers and prices, open times, rules, and the actions the person can take, each with its confirm link. |
| `start_action` | Get the confirm link for one action on one Bot Mall listing (book an open time, request a visit, apply). |

## Docs

- Website: https://botsincorporated.com/mall
- MCP Server URL: https://botsincorporated.com/mall/mcp

Logo is the Bots Incorporated logo from the vendor's plugin submission.

## License

MIT
