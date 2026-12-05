# SeatGeek

Cursor plugin that connects agents to [SeatGeek](https://seatgeek.com) through SeatGeek's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

SeatGeek is a ticket marketplace for concerts, sports, theater, and other live events. Search for events and see dates, venues, and starting ticket prices.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **SeatGeek**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin seatgeek` in chat.

In Grok Bot, open **Settings → Plugins** and install **SeatGeek**.

## MCP

```json
{
  "mcpServers": {
    "seatgeek": {
      "type": "http",
      "url": "https://mcp-app.seatgeek.com/mcp",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. When this plugin was added, the server answered a read-only `eventSearch` call without any sign-in. If SeatGeek adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Events | Search events, for example by performer, with dates, venues, and starting prices (`eventSearch`) |

SeatGeek publishes no public documentation for this server that could be found, and only the tool named above was checked. The hosted server is the source of truth for tool names and schemas. Ask the agent to list the SeatGeek tools after connecting to see everything it offers.

## Notes

- Ticket prices and availability change quickly. Check the event page on SeatGeek before you buy.
- Revoke access by disconnecting the plugin.

## Docs

- SeatGeek: https://seatgeek.com
- Server URL: https://mcp-app.seatgeek.com/mcp

Logo is SeatGeek's official mark, from the verified `seatgeek` GitHub organization.

## License

MIT
