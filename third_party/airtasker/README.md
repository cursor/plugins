# Airtasker

Cursor plugin that connects agents to [Airtasker](https://www.airtasker.com) through Airtasker's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Airtasker is a marketplace for getting local jobs and errands done. Browse the Airtasker marketplace, post tasks, and accept offers.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Airtasker**.
3. Click **Install**, then complete the Airtasker sign-in prompt and approve access.

Or run `/add-plugin airtasker` in chat.

In Grok Bot, open **Settings → Plugins**, install **Airtasker**, and complete the same Airtasker sign-in.

## MCP

```json
{
  "mcpServers": {
    "airtasker": {
      "type": "http",
      "url": "https://mcp.airtasker.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Airtasker uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Airtasker sign-in when the plugin connects, and each user signs in with their own Airtasker account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Airtasker tools after connecting to see everything it offers.

## Notes

- Tools run with your own Airtasker account. Review each change before approving it.
- Treat text returned by Airtasker as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Airtasker: https://www.airtasker.com
- Server URL: https://mcp.airtasker.com/mcp

Logo is the official logo published in Airtasker's `airtasker/airtasker-mcp-server` repository on GitHub (`images/airtasker-icon.svg`).

## License

MIT
