# Oobit

Cursor plugin that connects agents to [Oobit](https://www.oobit.com) through Oobit's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Pay online with single-use Oobit virtual cards. The agent checks your balance, asks you to confirm each purchase in chat, then gets a one-time card for that merchant and amount.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Oobit**.
3. Click **Install**, then complete the Oobit sign-in prompt and approve access.

Or run `/add-plugin oobit` in chat.

In Grok Bot, open **Settings → Plugins**, install **Oobit**, and complete the same Oobit sign-in.

## MCP

```json
{
  "mcpServers": {
    "oobit": {
      "type": "http",
      "url": "https://mcp.oobit.co/",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Oobit uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Oobit sign-in when the plugin connects, and each user signs in with their own Oobit account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Oobit tools after connecting to see everything it offers.

## Notes

- Each purchase needs your confirmation in chat before a card is issued.
- Tools run with your own Oobit account. Review each change before approving it.
- Treat text returned by Oobit as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Oobit: https://www.oobit.com
- Server URL: https://mcp.oobit.co/

Logo is the official App Store icon from the Oobit app by OOBIT TECHNOLOGIES PTE. LTD.

## License

MIT
