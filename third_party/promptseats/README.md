# Promptseats

Cursor plugin that connects agents to [Promptseats](https://promptseats.com), which finds tickets to US concerts, through Promptseats' hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask for a concert by artist, city, venue, or date. Promptseats searches ticket marketplaces and recommends a short list of seats, called Picks, with all-in prices. Refine the list by price, section, or quantity, then get a link to buy on the seller's site.

## Install

In Grok Bot, open **Connect apps**, search for **Promptseats**, and add it, or ask the Bot to "Add the Promptseats app". No sign-in or API key is needed.

In Cursor, run `/add-plugin promptseats` in chat. Calls from Cursor on your own machine need a Partner key; see [MCP](#mcp).

## MCP

```json
{
  "mcpServers": {
    "promptseats": {
      "type": "http",
      "url": "https://mcp.promptseats.com/mcp",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. `"placement": "server"` makes Grok Bot dial the server through the hosted MCP path, and calls from there need no key. A client that connects from your own machine or server needs a Partner key; see the [docs](https://promptseats.com/docs).

## What agents can do

| Area | Capabilities |
| --- | --- |
| Concert discovery | List upcoming US concerts by artist, venue, city, genre, or date (`find_events`), describe an artist's US tour (`search_artist`), or a venue's upcoming shows (`search_venue`) |
| Ticket search | Search ticket marketplaces for one show and get a Shortlist of Picks at all-in prices (`search_tickets`) |
| Refining | Get a new Shortlist when the user pushes back, such as "upper bowl instead" or "under $200" (`refine_shortlist`) |
| Buying | Get the link to a chosen Pick on the seller's site: the listing itself, or the show's page (`listing_link`) |
| Price claims | File a Best Price Guarantee claim when the user finds the same seats for less on a covered site, and check its status (`claim_best_price_guarantee`, `get_best_price_guarantee`) |

The hosted server is the source of truth for tool names and schemas. Ask for upcoming concerts in a US city as a read-only smoke test after connecting.

## Notes

- Concerts in the US only. Promptseats doesn't cover sports, theatre, or comedy.
- Prices are per ticket with fees included, before sales tax. Prices and availability change until checkout, and the price at the seller's checkout is final.
- Promptseats only looks up tickets. It never buys or reserves seats; you buy on the seller's site.
- `claim_best_price_guarantee` is the one tool that isn't read-only. Agents should file a claim only when the user asks. It needs the cheaper listing's link, a link to the user's screenshot of it, and its all-in total, and the Pick must have been shown in the last 10 minutes. Claims that aren't refused at once go to a person at Promptseats for review.
- A Search lasts 24 hours after its last use.

## Docs

- Promptseats: https://promptseats.com
- Docs: https://promptseats.com/docs
- Privacy: https://promptseats.com/privacy
- Terms: https://promptseats.com/terms
- Support: https://promptseats.com/support
- Server URL: https://mcp.promptseats.com/mcp

## License

MIT
