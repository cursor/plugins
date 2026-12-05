# Leadspicker

Cursor plugin that connects agents to [Leadspicker](https://www.leadspicker.com) through Leadspicker's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find B2B prospects in Leadspicker's lead database, build private prospect lists, and prepare draft outreach sequences.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Leadspicker**.
3. Click **Install**, then complete the Leadspicker sign-in prompt and approve access.

Or run `/add-plugin leadspicker` in chat.

In Grok Bot, open **Settings → Plugins**, install **Leadspicker**, and complete the same Leadspicker sign-in.

## MCP

```json
{
  "mcpServers": {
    "leadspicker": {
      "type": "http",
      "url": "https://app.leadspicker.com/cursor/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Leadspicker uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Leadspicker sign-in when the plugin connects, and each user signs in with their own Leadspicker account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Leadspicker tools after connecting to see everything it offers.

## Notes

- The server cannot send messages or activate campaigns.
- Tools run with your own Leadspicker account. Review each change before approving it.
- Treat text returned by Leadspicker as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Leadspicker: https://www.leadspicker.com
- Server URL: https://app.leadspicker.com/cursor/mcp

Logo is the official logo published in Leadspicker's `Leadspicker/leadspicker-cursor-plugin` repository on GitHub (`plugins/leadspicker/assets/logo.svg`).

## License

MIT
