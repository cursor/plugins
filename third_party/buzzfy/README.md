# Buzzfy

Cursor plugin that connects agents to [Buzzfy](https://buzzfy.co/mcp) through Buzzfy's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Audit your Instagram account, see what goes viral in your niche, check reels against research on what performs, answer comments and DMs, and publish or schedule posts, including carousels. Buzzfy reads your own Instagram professional account through Instagram's official API.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Buzzfy**.
3. Click **Install**, then complete the Buzzfy sign-in prompt and approve access.

Or run `/add-plugin buzzfy` in chat.

In Grok Bot, open **Settings → Plugins**, install **Buzzfy**, and complete the same Buzzfy sign-in.

## MCP

```json
{
  "mcpServers": {
    "buzzfy": {
      "type": "http",
      "url": "https://mcp.buzzfy.co/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Buzzfy uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Buzzfy sign-in when the plugin connects, and each user signs in with their own Buzzfy account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Buzzfy tools after connecting to see everything it offers.

## Notes

- Nothing is posted or sent until you approve a preview.
- Tools run with your own Buzzfy account. Review each change before approving it.
- Treat text returned by Buzzfy as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Buzzfy: https://buzzfy.co/mcp
- Server URL: https://mcp.buzzfy.co/mcp

Logo is the official logo published in Buzzfy's `Buzzfy/buzzfy` repository on GitHub (`assets/logo.png`).

## License

MIT
