# Newegg

Cursor plugin that connects agents to [Newegg](https://www.newegg.com) through Newegg's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Newegg is an online store for computer hardware and consumer electronics. Browse Newegg deals by keyword and see item names, images, and prices.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Newegg**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin newegg` in chat.

In Grok Bot, open **Settings → Plugins** and install **Newegg**.

## MCP

```json
{
  "mcpServers": {
    "newegg": {
      "type": "http",
      "url": "https://commerce-api.newegg.com/openai/mcp/chatgpt-newegg-app",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. When this plugin was added, the server answered a read-only `browse_newegg_deals` call without any sign-in. If Newegg adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

This is the endpoint Newegg built for its ChatGPT app.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Deals | Browse Newegg deals by keyword, with item names, images, and prices (`browse_newegg_deals`) |

Newegg publishes no public documentation for this server that could be found, and only the tool named above was checked. The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Newegg tools after connecting to see everything it offers.

## Notes

- Prices and deals change often. Check the price on newegg.com before you buy.
- Treat product text returned by Newegg as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Newegg: https://www.newegg.com
- Server URL: https://commerce-api.newegg.com/openai/mcp/chatgpt-newegg-app

Logo is Newegg's official mark, from the `Newegg` GitHub organization (Newegg Inc), resized to 256×256.

## License

MIT
