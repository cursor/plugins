# SeatGeek

Cursor plugin that connects agents to [SeatGeek](https://seatgeek.com), the ticket marketplace for concerts, sports, theater, and other live events, through SeatGeek's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search events by artist, team, show, place, or date; browse upcoming events with dates, venues, and starting prices; and see the top ticket listings for an event by section, row, price, and perks. Tickets are bought on SeatGeek.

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

The plugin ships the server URL only, with no API key or client ID. The server answers without sign-in; when this plugin was added, a read-only `eventSearch` call worked with no credentials. If SeatGeek adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Event search | Search SeatGeek events, for example by performer, team, or city, with dates, venues, and starting prices (`eventSearch`) |
| Event browsing | Show several events at once, with images, dates, venues, and starting prices (`eventCarousel`) |
| Ticket listings | Show the top ticket listings for one event, with sections, rows, seats, prices, and perks on a venue map (`eventListings`) |

SeatGeek listed these 3 tools at the time of writing. The hosted server is the source of truth for tool names and schemas. Ask for upcoming events for a team or artist as a read-only smoke test after connecting.

## Notes

- SeatGeek's tool descriptions tell the agent to find an event with `eventSearch` first, then pass its ID to `eventCarousel` or `eventListings`.
- `eventCarousel` and `eventListings` are built for clients that render SeatGeek's event cards and venue maps. In Cursor, the agent reads the same data and summarizes it in text.
- The tools only search and show listings. You buy tickets on SeatGeek, and prices and availability change quickly, so check the event page before you buy.
- Revoke access by disconnecting the plugin.

## Docs

- SeatGeek: https://seatgeek.com
- Server URL: https://mcp-app.seatgeek.com/mcp

Logo is SeatGeek's official mark, from the verified `seatgeek` GitHub organization.

## License

MIT
