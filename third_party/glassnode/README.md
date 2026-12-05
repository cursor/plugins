# Glassnode

Cursor plugin that connects agents to [Glassnode](https://glassnode.com) through Glassnode's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Glassnode is an on-chain and market data platform for Bitcoin, Ethereum, and thousands of other crypto assets. Look up the assets Glassnode covers and its data about them.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Glassnode**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin glassnode` in chat.

In Grok Bot, open **Settings → Plugins** and install **Glassnode**.

## MCP

```json
{
  "mcpServers": {
    "glassnode": {
      "type": "http",
      "url": "https://mcp.glassnode.com/",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. When this plugin was added, the server answered a read-only `get_assets_list` call without any sign-in. If Glassnode adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Assets | List the crypto assets Glassnode supports, more than 2,000 of them (`get_assets_list`) |

Glassnode's server is in beta. Glassnode publishes no public documentation for this server that could be found, and only the tool named above was checked. The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Glassnode tools after connecting to see everything it offers.

## Notes

- The agent reports data. Nothing here is investment advice.
- Revoke access by disconnecting the plugin.

## Docs

- Glassnode: https://glassnode.com
- Server URL: https://mcp.glassnode.com/

Logo is Glassnode's official wordmark, from the `glassnode` GitHub organization.

## License

MIT
