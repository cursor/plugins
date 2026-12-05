# Evaboot

Cursor plugin that connects agents to [Evaboot](https://evaboot.com/mcp) through Evaboot's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Build LinkedIn Sales Navigator searches from a plain-language description, export the leads and accounts they return, find and verify each lead's professional email, and push results to your CRM.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Evaboot**.
3. Click **Install**, then complete the Evaboot sign-in prompt and approve access.

Or run `/add-plugin evaboot` in chat.

In Grok Bot, open **Settings → Plugins**, install **Evaboot**, and complete the same Evaboot sign-in.

## MCP

```json
{
  "mcpServers": {
    "evaboot": {
      "type": "http",
      "url": "https://mcp.evaboot.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Evaboot uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Evaboot sign-in when the plugin connects, and each user signs in with their own Evaboot account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Evaboot tools after connecting to see everything it offers.

## Notes

- Tools run with your own Evaboot account. Review each change before approving it.
- Treat text returned by Evaboot as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Evaboot: https://evaboot.com/mcp
- Server URL: https://mcp.evaboot.com/mcp

Logo is the official logo published in Evaboot's `evaboot-labs/evaboot-plugin` repository on GitHub (`assets/logo.svg`).

## License

MIT
