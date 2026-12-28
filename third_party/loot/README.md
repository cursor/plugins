# Loot

Cursor plugin that connects agents to [Loot](https://www.getloot.com) through Loot's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Loot provides working capital to small businesses in the United States, mainly a revolving business line of credit. Its MCP server lets the agent check the signed-in business's line of credit: how much credit is available, which payments are coming up, and what was drawn and paid recently.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Loot**.
3. Click **Install**, then sign in with your own Loot account and approve access.

Or run `/add-plugin loot` in chat.

In Grok Bot, open **Settings → Plugins**, install **Loot**, and complete the same Loot sign-in.

## MCP

```json
{
  "mcpServers": {
    "loot": {
      "type": "http",
      "url": "https://mcp.getloot.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Loot uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Loot sign-in when the plugin connects, and each user signs in with their own Loot account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need an active Loot line of credit.

## What agents can do

| Tool | What it returns |
| --- | --- |
| `get_available_credit` | The credit available on your Loot line right now |
| `get_upcoming_payments` | Your upcoming payments, with dates and amounts |
| `get_recent_activity` | Recent draws and payments on your line of credit |

These are the server's three tools. Ask something like "How much credit do I have before this inventory order?" or "When is my next Loot payment?"

## Notes

- The server is read-only. It cannot draw funds, skip or lower a payment, pull statements, or apply for credit; do those in the Loot app or with Loot support.
- Answers include your business's financial details. Keep them to chats you trust.
- Revoke access by disconnecting the plugin.

## Docs

- Loot: https://www.getloot.com
- Loot help desk: https://helpdesk.getloot.com
- Server URL: https://mcp.getloot.com/mcp

Logo is Loot's official mark, from the `Loot-US` GitHub organization avatar, resized to 256×256. It matches the site icon on getloot.com.

## License

MIT
