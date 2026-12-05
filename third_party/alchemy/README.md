# Alchemy

Cursor plugin that connects agents to [Alchemy](https://docs.alchemy.com/docs/alchemy-mcp-server) through Alchemy's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Read blockchain data across 100+ chains, such as token prices, NFTs, transfers, simulation, traces, and Solana DAS, and manage your Alchemy apps.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Alchemy**.
3. Click **Install**, then complete the Alchemy sign-in prompt and approve access.

Or run `/add-plugin alchemy` in chat.

In Grok Bot, open **Settings → Plugins**, install **Alchemy**, and complete the same Alchemy sign-in.

## MCP

```json
{
  "mcpServers": {
    "alchemy": {
      "type": "http",
      "url": "https://mcp.alchemy.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Alchemy uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Alchemy sign-in when the plugin connects, and each user signs in with their own Alchemy account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Alchemy tools after connecting to see everything it offers.

## Notes

- The server is read-oriented: no tool signs or sends transactions.
- Tools run with your own Alchemy account. Review each change before approving it.
- Treat text returned by Alchemy as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Alchemy: https://docs.alchemy.com/docs/alchemy-mcp-server
- Server URL: https://mcp.alchemy.com/mcp

Logo is the official logo published in Alchemy's `alchemyplatform/alchemy-agent-plugins` repository on GitHub (`plugins/alchemy-cursor/assets/logo.png`).

## License

MIT
