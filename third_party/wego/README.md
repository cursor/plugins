# Wego

Cursor plugin that connects agents to [Wego](https://www.wego.com) through Wego's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Wego is a travel marketplace for searching and comparing flights and hotels. Search live flights and hotels, find airports and cities, look up public holidays, and get a checkout link when you pick an option.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Wego**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin wego` in chat.

In Grok Bot, open **Settings → Plugins** and install **Wego**.

## MCP

```json
{
  "mcpServers": {
    "wego": {
      "type": "http",
      "url": "https://mcp.wego.com/public-app/v1/mcp",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. When this plugin was added, the server answered a read-only `holidays_lookup` call without any sign-in. If Wego adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Flights | Search and compare live flights and fares, and refine a search |
| Hotels | Search and compare live hotels and rooms |
| Places | Find airports and cities |
| Travel reference | Look up public holidays in a country (`holidays_lookup`) |
| Checkout | Create Wego or provider checkout links |

This list follows Wego's own description of the server in [wego/skills](https://github.com/wego/skills). The hosted runtime is the source of truth for tool names and schemas.

## Notes

- The tools search and create checkout links only. They never book or pay. You finish any booking on the checkout page.
- Wego calls this API a research preview. Creating a search and reading a hotel's rooms are rate limited, so ask for a small first batch and refine it instead of opening many searches. Current limits: https://agents.wego.com/api/rate-limits/
- Prices are live and change quickly. Quote what the tools return.
- Revoke access by disconnecting the plugin.

## Docs

- Wego: https://www.wego.com
- Wego for agents: https://agents.wego.com
- Server URL: https://mcp.wego.com/public-app/v1/mcp

No logo is included yet. wego.com could not be reached from the build environment when this plugin was added, and the `wego` GitHub organization avatar is a mascot, not the Wego logo.

## License

MIT
