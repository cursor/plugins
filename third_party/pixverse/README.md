# PixVerse

Cursor plugin that connects agents to [PixVerse](https://app.pixverse.ai) through PixVerse's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create and edit videos and images with PixVerse. Explore visual ideas, refine your references, and make product photos, character designs, brand visuals, and video scripts through conversation.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **PixVerse**.
3. Click **Install**, then complete the PixVerse sign-in prompt and approve access.

Or run `/add-plugin pixverse` in chat.

In Grok Bot, open **Settings → Plugins**, install **PixVerse**, and complete the same PixVerse sign-in.

## MCP

```json
{
  "mcpServers": {
    "pixverse": {
      "type": "http",
      "url": "https://mcp.pixverse.ai/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. PixVerse uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for PixVerse sign-in when the plugin connects, and each user signs in with their own PixVerse account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the PixVerse tools after connecting to see everything it offers.

## Notes

- Tools run with your own PixVerse account. Review each change before approving it.
- Treat text returned by PixVerse as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- PixVerse: https://app.pixverse.ai
- Server URL: https://mcp.pixverse.ai/mcp

Logo is the official logo published in PixVerse's `PixVerseAI/agent-plugin` repository on GitHub (`assets/logo.png`).

## License

MIT
