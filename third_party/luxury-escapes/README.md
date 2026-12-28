# Luxury Escapes

Cursor plugin that connects agents to [Luxury Escapes](https://luxuryescapes.com), the travel company that sells limited-time deals on hotels, tours, and cruises, through Luxury Escapes' official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search Luxury Escapes hotel offers, compare pricing, star and guest ratings, and included amenities, and get a link to each offer to book on Luxury Escapes.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Luxury Escapes**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin luxury-escapes` in chat.

In Grok Bot, open **Settings → Plugins** and install **Luxury Escapes**.

## MCP

```json
{
  "mcpServers": {
    "luxury-escapes": {
      "type": "http",
      "url": "https://apiv2.luxuryescapes.com/api/mcp",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. The server answers without sign-in; when this plugin was added, a read-only `search_hotels_by_name` call worked with no credentials. If Luxury Escapes adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Hotel offers | Search Luxury Escapes hotel offers by property name (`search_hotels_by_name`) |
| Offer details | Compare offer pricing, star ratings, guest ratings, and included amenities |
| Booking links | Get a direct link to each offer on Luxury Escapes |

Luxury Escapes describes its hotel search this way at the time of writing. The hosted server is the source of truth for tool names and schemas. Ask for Luxury Escapes offers at a hotel you know as a read-only smoke test after connecting.

## Notes

- The tools search offers only. You book and pay on luxuryescapes.com.
- Offers are limited-time and prices change. Check the offer on luxuryescapes.com before you book.
- Revoke access by disconnecting the plugin.

## Docs

- Luxury Escapes: https://luxuryescapes.com
- Server URL: https://apiv2.luxuryescapes.com/api/mcp

Logo is the official App Store icon from the Luxury Escapes app by Lux Group Limited.

## License

MIT
