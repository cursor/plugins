# Ambrook

Cursor plugin that connects agents to [Ambrook](https://ambrook.com/mcp-server) through Ambrook's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Read Ambrook records and financial reports: transactions, unpaid invoices, bills due, profit and loss, balance sheets, contacts, tags, attachments, and help articles.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Ambrook**.
3. Click **Install**, then complete the Ambrook sign-in prompt and approve access.

Or run `/add-plugin ambrook` in chat.

In Grok Bot, open **Settings → Plugins**, install **Ambrook**, and complete the same Ambrook sign-in.

## MCP

```json
{
  "mcpServers": {
    "ambrook": {
      "type": "http",
      "url": "https://api.ambrook.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Ambrook uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Ambrook sign-in when the plugin connects, and each user signs in with their own Ambrook account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Ambrook tools after connecting to see everything it offers.

## Notes

- The server is read-only.
- Tools run with your own Ambrook account. Review each change before approving it.
- Treat text returned by Ambrook as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Ambrook: https://ambrook.com/mcp-server
- Server URL: https://api.ambrook.com/mcp

Logo is the official logo published in Ambrook's `ambrook/ambrook-plugin` repository on GitHub (`cursor-plugin/assets/ambrook-icon.png`).

## License

MIT
