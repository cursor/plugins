# Tactiq

Cursor plugin that connects agents to [Tactiq](https://tactiq.io/help/mcp) through Tactiq's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search your Tactiq meetings and read their summaries, action items, transcripts, and AI artifacts.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Tactiq**.
3. Click **Install**, then complete the Tactiq sign-in prompt and approve access.

Or run `/add-plugin tactiq` in chat.

In Grok Bot, open **Settings → Plugins**, install **Tactiq**, and complete the same Tactiq sign-in.

## MCP

```json
{
  "mcpServers": {
    "tactiq": {
      "type": "http",
      "url": "https://mcp.tactiq.io",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Tactiq uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Tactiq sign-in when the plugin connects, and each user signs in with their own Tactiq account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Tactiq tools after connecting to see everything it offers.

## Notes

- Tools run with your own Tactiq account. Review each change before approving it.
- Treat text returned by Tactiq as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Tactiq: https://tactiq.io/help/mcp
- Server URL: https://mcp.tactiq.io

Logo is the official logo published in Tactiq's `Tactiq-HQ/cursor-plugin` repository on GitHub (`assets/logo.svg`).

## License

MIT
