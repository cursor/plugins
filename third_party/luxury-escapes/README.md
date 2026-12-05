# Luxury Escapes

Cursor plugin that connects agents to [Luxury Escapes](https://luxuryescapes.com) through Luxury Escapes' official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Luxury Escapes is a travel company that sells limited-time deals on hotels, tours, and cruises. Search Luxury Escapes hotel offers by name and see guest ratings and a link to each offer.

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

The plugin ships the server URL only, with no API key or client ID. When this plugin was added, the server answered a read-only `search_hotels_by_name` call without any sign-in. If Luxury Escapes adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Hotels | Search hotel offers by name, with guest ratings and a link to the offer (`search_hotels_by_name`) |

Luxury Escapes publishes no public documentation for this server that could be found, and only the tool named above was checked. The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Luxury Escapes tools after connecting to see everything it offers.

## Notes

- Offers are limited-time and prices change. Check the offer on luxuryescapes.com before you book.
- Revoke access by disconnecting the plugin.

## Docs

- Luxury Escapes: https://luxuryescapes.com
- Server URL: https://apiv2.luxuryescapes.com/api/mcp

No logo is included yet. luxuryescapes.com could not be reached from the build environment when this plugin was added, and the only official copy found on GitHub is a 400×45 wordmark, too small to make a clean square icon.

## License

MIT
