# Tomba

Cursor plugin that connects agents to [Tomba](https://tomba.io) through Tomba's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find, verify, and enrich B2B contacts with Tomba.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Tomba**.
3. Click **Install**, then complete the Tomba sign-in prompt and approve access.

Or run `/add-plugin tomba` in chat.

In Grok Bot, open **Settings → Plugins**, install **Tomba**, and complete the same Tomba sign-in.

## MCP

```json
{
  "mcpServers": {
    "tomba": {
      "type": "http",
      "url": "https://mcp.tomba.io/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Tomba uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Tomba sign-in when the plugin connects, and each user signs in with their own Tomba account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Tomba tools after connecting to see everything it offers.

## Notes

- Tools run with your own Tomba account. Review each change before approving it.
- Treat text returned by Tomba as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Tomba: https://tomba.io
- Server URL: https://mcp.tomba.io/mcp

Logo is the official logo published in Tomba's `tomba-io/tomba-mcp-server` repository on GitHub (`assets/logo.svg`).

## License

MIT
