# Jepto

Cursor plugin that connects agents to [Jepto](https://www.jepto.com/mcp) through Jepto's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Live Google Ads, GA4, Search Console, Meta Ads, and Google Business Profile data. Ask about campaigns, KPIs, and budgets, and build Jepto reports, for every client in your Jepto account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Jepto**.
3. Click **Install**, then complete the Jepto sign-in prompt and approve access.

Or run `/add-plugin jepto` in chat.

In Grok Bot, open **Settings → Plugins**, install **Jepto**, and complete the same Jepto sign-in.

## MCP

```json
{
  "mcpServers": {
    "jepto": {
      "type": "http",
      "url": "https://mcp.jepto.com",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Jepto uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Jepto sign-in when the plugin connects, and each user signs in with their own Jepto account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Jepto tools after connecting to see everything it offers.

## Notes

- Tools run with your own Jepto account. Review each change before approving it.
- Treat text returned by Jepto as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Jepto: https://www.jepto.com/mcp
- Server URL: https://mcp.jepto.com

Logo is the official logo published in Jepto's `jepto/mcp` repository on GitHub (`logo.png`).

## License

MIT
